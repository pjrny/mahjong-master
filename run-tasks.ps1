# run-tasks.ps1 - unattended Aider driver for Mahjong Master.
# Safe to re-run: tasks listed in logs\done.txt are skipped. Reads model.txt before EACH task.
$ErrorActionPreference = 'Continue'
$Root   = Split-Path -Parent $MyInvocation.MyCommand.Path
$Logs   = Join-Path $Root 'logs'
$Branch = 'aider/phase1'
$TaskTimeoutMin = 75
$Aider  = 'D:\AIWorkspace\tools\bin\aider.exe'
$Ollama = 'D:\AIWorkspace\tools\ollama\ollama.exe'
New-Item -ItemType Directory -Force -Path $Logs | Out-Null
Set-Location $Root

$env:PYTHONUTF8 = '1'
$env:PYTHONIOENCODING = 'utf-8'
$env:OLLAMA_API_BASE = 'http://127.0.0.1:11434'
$env:OLLAMA_MODELS = 'D:\AIWorkspace\ollama-models'
$env:AIDER_ANALYTICS_DISABLE = '1'
$env:PATH = 'D:\AIWorkspace\tools\bin;' + $env:PATH
foreach ($g in @('C:\Program Files\Git\cmd','D:\AIWorkspace\tools\mingit\cmd')) { if (Test-Path $g) { $env:PATH = "$g;" + $env:PATH } }

function Now { (Get-Date).ToString('yyyy-MM-dd HH:mm:ss') }
function Write-Status([string]$task, [string]$model, [string]$state) {
    $lines = @("state: $state", "current task: $task", "model: $model", "last update: $(Now)", "driver pid: $PID")
    try { Set-Content -Path (Join-Path $Logs 'status.txt') -Value $lines -Encoding ASCII } catch {}
}

# single-instance lock
$lock = Join-Path $Logs 'driver.lock'
if (Test-Path $lock) {
    $old = (Get-Content $lock -ErrorAction SilentlyContinue | Select-Object -First 1)
    if ($old -and (Get-Process -Id ([int]$old) -ErrorAction SilentlyContinue)) { Write-Output "Driver already running (PID $old)."; exit 0 }
}
Set-Content -Path $lock -Value $PID -Encoding ASCII

# keep Wolf awake (ES_CONTINUOUS | ES_SYSTEM_REQUIRED) for the life of this thread
Add-Type -Namespace Win32 -Name Power -MemberDefinition '[System.Runtime.InteropServices.DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint esFlags);'
[void][Win32.Power]::SetThreadExecutionState([uint32]2147483649)

function Ensure-Ollama {
    try { Invoke-RestMethod -Uri 'http://127.0.0.1:11434/api/tags' -TimeoutSec 5 | Out-Null; return $true } catch {}
    Write-Output "$(Now) Ollama not serving; starting ollama serve (detached)."
    Start-Process -FilePath $Ollama -ArgumentList 'serve' -WindowStyle Hidden
    for ($i = 0; $i -lt 30; $i++) {
        Start-Sleep -Seconds 2
        try { Invoke-RestMethod -Uri 'http://127.0.0.1:11434/api/tags' -TimeoutSec 5 | Out-Null; return $true } catch {}
    }
    return $false
}

function Model-Present([string]$model) {
    $name = $model -replace '^ollama(_chat)?/', ''
    try {
        $tags = Invoke-RestMethod -Uri 'http://127.0.0.1:11434/api/tags' -TimeoutSec 10
        return [bool]($tags.models | Where-Object { $_.name -eq $name })
    } catch { return $true }   # cannot tell; let aider try
}

function Git-Out { param([Parameter(ValueFromRemainingArguments=$true)]$GitArgs) (& git @GitArgs 2>&1 | Out-String).Trim() }

function Run-Aider([string]$model, [string]$taskFile, [string[]]$files, [string[]]$ctx, [string]$tag, [string]$editFormat) {
    $out = Join-Path $Logs "$tag.out"; $err = Join-Path $Logs "$tag.err"
    $emptyIn = Join-Path $Logs 'empty.txt'
    if (-not (Test-Path $emptyIn)) { New-Item -ItemType File -Path $emptyIn | Out-Null }
    $argList = @('--model', $model, '--message-file', $taskFile, '--no-pretty', '--no-stream')
    if ($editFormat) { $argList += @('--edit-format', $editFormat) }
    foreach ($c in $ctx) { $argList += @('--read', $c) }
    $argList += $files
    $p = Start-Process -FilePath $Aider -ArgumentList $argList -WorkingDirectory $Root -NoNewWindow -PassThru `
         -RedirectStandardOutput $out -RedirectStandardError $err -RedirectStandardInput $emptyIn
    $null = $p.Handle
    $deadline = (Get-Date).AddMinutes($TaskTimeoutMin)
    while (-not $p.WaitForExit(30000)) {
        Write-Status $script:curTask $model 'running'
        if ((Get-Date) -gt $deadline) {
            Add-Content (Join-Path $Logs "$tag.out") "`n[driver] TIMEOUT after $TaskTimeoutMin min - killing aider pid $($p.Id)"
            & taskkill /PID $p.Id /T /F | Out-Null
            break
        }
    }
    $p.WaitForExit()
    $code = if ($p.HasExited) { $p.ExitCode } else { -1 }
    return $code
}

# --- git sanity ---
if (-not (Test-Path (Join-Path $Root '.git'))) { Write-Output 'Not a git repo'; exit 1 }
$cur = Git-Out rev-parse --abbrev-ref HEAD
if ($cur -ne $Branch) { Git-Out checkout $Branch | Out-Null }

if (-not (Ensure-Ollama)) { Write-Status '-' '-' 'ERROR: ollama not reachable'; Remove-Item $lock -ErrorAction SilentlyContinue; exit 3 }

$doneFile = Join-Path $Logs 'done.txt'
if (-not (Test-Path $doneFile)) { New-Item -ItemType File -Path $doneFile | Out-Null }
$failFile = Join-Path $Logs 'failed.txt'

$tasks = Get-ChildItem -Path (Join-Path $Root 'tasks') -Filter '*.md' | Sort-Object Name
foreach ($t in $tasks) {
    $name = $t.Name
    $done = @(Get-Content $doneFile -ErrorAction SilentlyContinue)
    if ($done -contains $name) { continue }
    $script:curTask = $name
    $num = $name.Substring(0, 2)

    $model = (Get-Content (Join-Path $Root 'model.txt') | Where-Object { $_.Trim() } | Select-Object -First 1).Trim()
    if (-not (Ensure-Ollama)) { Write-Status $name $model 'ERROR: ollama not reachable'; break }
    if (-not (Model-Present $model)) { Write-Status $name $model "STOPPED: model $model not installed"; Add-Content (Join-Path $Logs "$num.log") "$(Now) model $model missing - stopping"; break }

    # parse Files: / Context: lines
    $text = Get-Content $t.FullName -Raw
    $files = @(); $ctx = @()
    if ($text -match '(?m)^Files:\s*(.+)$')   { $files = $Matches[1].Split(',') | ForEach-Object { $_.Trim() } | Where-Object { $_ } }
    if ($text -match '(?m)^Context:\s*(.+)$') { $ctx   = $Matches[1].Split(',') | ForEach-Object { $_.Trim() } | Where-Object { $_ -and (Test-Path (Join-Path $Root $_)) } }
    $files = @($files | Where-Object { $ctx -notcontains $_ })
    foreach ($f in $files) {
        $full = Join-Path $Root $f
        if (-not (Test-Path $full)) {
            New-Item -ItemType Directory -Force -Path (Split-Path -Parent $full) | Out-Null
            New-Item -ItemType File -Path $full | Out-Null
        }
    }
    # clean tree on the aider branch before each task
    if ((Git-Out rev-parse --abbrev-ref HEAD) -ne $Branch) { Git-Out checkout $Branch | Out-Null }
    Git-Out add --all | Out-Null
    if (Git-Out status --porcelain) { Git-Out commit --message "driver: placeholders/cleanup before task $num" | Out-Null }

    $logPath = Join-Path $Logs "$num.log"
    "=== $(Now) START $name model=$model files=$($files -join ',') ctx=$($ctx -join ',')" | Set-Content $logPath -Encoding UTF8
    Write-Status $name $model 'running'
    $head0 = Git-Out rev-parse HEAD
    $code = Run-Aider $model $t.FullName $files $ctx "$num.a" $null
    Get-Content (Join-Path $Logs "$num.a.out"), (Join-Path $Logs "$num.a.err") -ErrorAction SilentlyContinue | Add-Content $logPath -Encoding UTF8
    $head1 = Git-Out rev-parse HEAD
    $logText = Get-Content $logPath -Raw
    $editFail = $logText -match 'did not match any|SearchReplaceNoExactMatch|Failed to apply|did not conform|UnifiedDiffNoMatch|malformed|Only 3 reasonable|Unable to apply'

    if (($code -ne 0) -or ($head0 -eq $head1) -or $editFail) {
        "=== $(Now) attempt A: exit=$code commits=$(if ($head0 -ne $head1) {'yes'} else {'none'}) editFail=$editFail -> retry with --edit-format whole" | Add-Content $logPath
        Write-Status $name $model 'running (retry whole)'
        $code = Run-Aider $model $t.FullName $files $ctx "$num.b" 'whole'
        Get-Content (Join-Path $Logs "$num.b.out"), (Join-Path $Logs "$num.b.err") -ErrorAction SilentlyContinue | Add-Content $logPath -Encoding UTF8
        $head1 = Git-Out rev-parse HEAD
    }
    # leave tree clean (aider normally commits; this catches stray edits)
    Git-Out add --all | Out-Null
    if (Git-Out status --porcelain) { Git-Out commit --message "driver: uncommitted changes after task $num" | Out-Null; $head1 = Git-Out rev-parse HEAD }

    $changed = ($head0 -ne $head1)
    "=== $(Now) END $name exit=$code changed=$changed head=$head1" | Add-Content $logPath
    if (($code -eq 0) -and $changed) { Add-Content $doneFile $name }
    else { Add-Content $failFile "$(Now) $name exit=$code changed=$changed model=$model" }
    Write-Status $name $model 'idle between tasks'
}

Write-Status '-' '-' 'finished or stopped (see done.txt / failed.txt)'
[void][Win32.Power]::SetThreadExecutionState([uint32]2147483648)
Remove-Item $lock -ErrorAction SilentlyContinue
