# run-tasks.ps1 - unattended Aider driver for Mahjong Master.
# Safe to re-run: tasks listed in logs\done.txt are skipped. Reads model.txt before EACH task.
# A failing or timed-out task is marked in logs\failed.txt and the queue continues.
$ErrorActionPreference = 'Continue'
$Root   = Split-Path -Parent $MyInvocation.MyCommand.Path
$Logs   = Join-Path $Root 'logs'
$Branch = 'aider/phase1'
$TaskTimeoutMin = 60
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
    try { Set-Content -Path (Join-Path $Logs 'heartbeat.txt') -Value (Now) -Encoding ASCII } catch {}
    Keep-Awake
}
function Write-Log([string]$path, [string]$msg) {
    try { Add-Content -Path $path -Value $msg -Encoding UTF8 } catch { Write-Output $msg }
}

# keep Wolf awake: ES_CONTINUOUS | ES_SYSTEM_REQUIRED | ES_AWAYMODE_REQUIRED
# refreshed on every status write so a long WaitForExit cannot drop it
$script:KeepAwakeOk = $false
try {
    Add-Type -Namespace Win32 -Name Power -MemberDefinition '[System.Runtime.InteropServices.DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint esFlags);' -ErrorAction Stop
    $script:KeepAwakeOk = $true
} catch {
    # type may already exist from a previous run in this session
    $script:KeepAwakeOk = [bool]([Win32.Power].GetMethod('SetThreadExecutionState'))
}
function Keep-Awake {
    if (-not $script:KeepAwakeOk) { return }
    try { [void][Win32.Power]::SetThreadExecutionState([uint32]2147483713) } catch {}
}
Keep-Awake

# single-instance lock (stale lock from a dead PID is ignored)
$lock = Join-Path $Logs 'driver.lock'
if (Test-Path $lock) {
    $old = (Get-Content $lock -ErrorAction SilentlyContinue | Select-Object -First 1)
    $oldPid = 0
    [void][int]::TryParse("$old", [ref]$oldPid)
    if ($oldPid -and (Get-Process -Id $oldPid -ErrorAction SilentlyContinue)) {
        Write-Output "Driver already running (PID $oldPid)."
        exit 0
    }
}
Set-Content -Path $lock -Value $PID -Encoding ASCII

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
    } catch { return $true }
}

function Git-Out { param([Parameter(ValueFromRemainingArguments=$true)]$GitArgs) (& git @GitArgs 2>&1 | Out-String).Trim() }

function Stop-Tree([int]$ProcessId) {
    if ($ProcessId -le 0) { return }
    try { & taskkill /PID $ProcessId /T /F 2>$null | Out-Null } catch {}
    Start-Sleep -Seconds 2
}

function Run-Aider([string]$model, [string]$taskFile, [string[]]$files, [string[]]$ctx, [string]$tag, [string]$editFormat, [string]$driverLog) {
    $out = Join-Path $Logs "$tag.out"; $err = Join-Path $Logs "$tag.err"
    # Start-Process cannot append or share these files; recreate them.
    foreach ($f in @($out, $err)) { if (Test-Path $f) { Remove-Item $f -Force -ErrorAction SilentlyContinue } }
    $emptyIn = Join-Path $Logs 'empty.txt'
    if (-not (Test-Path $emptyIn)) { New-Item -ItemType File -Path $emptyIn | Out-Null }
    $argList = @('--model', $model, '--message-file', $taskFile, '--no-pretty', '--no-stream')
    if ($editFormat) { $argList += @('--edit-format', $editFormat) }
    foreach ($c in $ctx) { $argList += @('--read', $c) }
    $argList += $files
    $p = Start-Process -FilePath $Aider -ArgumentList $argList -WorkingDirectory $Root -WindowStyle Hidden -PassThru `
         -RedirectStandardOutput $out -RedirectStandardError $err -RedirectStandardInput $emptyIn
    if (-not $p) { Write-Log $driverLog "[driver] Start-Process failed for $tag"; return -2 }
    $null = $p.Handle
    $deadline = (Get-Date).AddMinutes($TaskTimeoutMin)
    $timedOut = $false
    try {
        while (-not $p.WaitForExit(30000)) {
            Write-Status $script:curTask $model "running ($tag)"
            if ((Get-Date) -gt $deadline) {
                $timedOut = $true
                Write-Log $driverLog "[driver] TIMEOUT after $TaskTimeoutMin min - killing aider pid $($p.Id) ($tag)"
                Stop-Tree $p.Id
                break
            }
        }
        if (-not $p.HasExited) {
            # do not hang forever if taskkill left a zombie handle
            $null = $p.WaitForExit(120000)
            if (-not $p.HasExited) { Stop-Tree $p.Id; return -1 }
        }
        if ($timedOut) { return -1 }
        if ($null -eq $p.ExitCode) { return -1 }
        return $p.ExitCode
    } catch {
        Write-Log $driverLog "[driver] Run-Aider error ($tag): $_"
        try { Stop-Tree $p.Id } catch {}
        return -3
    }
}

function Mark-Task([string]$name, [string]$logPath, [int]$code, [bool]$changed, [string]$head, [string]$model) {
    Write-Log $logPath "=== $(Now) END $name exit=$code changed=$changed head=$head"
    $doneFile = Join-Path $Logs 'done.txt'
    $failFile = Join-Path $Logs 'failed.txt'
    if (($code -eq 0) -and $changed) {
        $already = @(Get-Content $doneFile -ErrorAction SilentlyContinue)
        if ($already -notcontains $name) { Add-Content $doneFile $name }
    } else {
        Add-Content $failFile "$(Now) $name exit=$code changed=$changed model=$model"
    }
    Write-Status $name $model 'idle between tasks'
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
    $stem = [IO.Path]::GetFileNameWithoutExtension($name)
    $logPath = Join-Path $Logs "$stem.log"

    try {
        $model = (Get-Content (Join-Path $Root 'model.txt') | Where-Object { $_.Trim() } | Select-Object -First 1).Trim()
        if (-not (Ensure-Ollama)) { Write-Status $name $model 'ERROR: ollama not reachable'; Add-Content $failFile "$(Now) $name ollama not reachable - will resume later"; break }
        if (-not (Model-Present $model)) { Write-Status $name $model "STOPPED: model $model not installed"; Write-Log $logPath "$(Now) model $model missing - stopping"; break }

        $text = Get-Content $t.FullName -Raw
        $files = @(); $ctx = @(); $preferredFormat = $null
        if ($text -match '(?m)^Files:\s*(.+)$')      { $files = $Matches[1].Split(',') | ForEach-Object { $_.Trim() } | Where-Object { $_ } }
        if ($text -match '(?m)^Context:\s*(.+)$')    { $ctx   = $Matches[1].Split(',') | ForEach-Object { $_.Trim() } | Where-Object { $_ -and (Test-Path (Join-Path $Root $_)) } }
        if ($text -match '(?m)^EditFormat:\s*(\S+)') { $preferredFormat = $Matches[1].Trim() }
        $files = @($files | Where-Object { $ctx -notcontains $_ })
        foreach ($f in $files) {
            $full = Join-Path $Root $f
            if (-not (Test-Path $full)) {
                New-Item -ItemType Directory -Force -Path (Split-Path -Parent $full) | Out-Null
                New-Item -ItemType File -Path $full | Out-Null
            }
        }
        if ((Git-Out rev-parse --abbrev-ref HEAD) -ne $Branch) { Git-Out checkout $Branch | Out-Null }
        Git-Out add --all | Out-Null
        if (Git-Out status --porcelain) { Git-Out commit --message "driver: placeholders/cleanup before task $stem" | Out-Null }

        "=== $(Now) START $name model=$model format=$preferredFormat files=$($files -join ',') ctx=$($ctx -join ',')" | Set-Content $logPath -Encoding UTF8
        Write-Status $name $model 'running'
        $head0 = Git-Out rev-parse HEAD
        $code = Run-Aider $model $t.FullName $files $ctx "$stem.a" $preferredFormat $logPath
        foreach ($side in @("$stem.a.out", "$stem.a.err")) {
            $sp = Join-Path $Logs $side
            if (Test-Path $sp) { Get-Content $sp -ErrorAction SilentlyContinue | Add-Content $logPath -Encoding UTF8 }
        }
        $head1 = Git-Out rev-parse HEAD
        $logText = ''
        try { $logText = Get-Content $logPath -Raw -ErrorAction SilentlyContinue } catch {}
        $editFail = $logText -match 'did not match any|SearchReplaceNoExactMatch|Failed to apply|did not conform|UnifiedDiffNoMatch|malformed|Only 3 reasonable|Unable to apply'

        $needRetry = ($code -ne 0) -or ($head0 -eq $head1) -or $editFail
        $alreadyWhole = ($preferredFormat -eq 'whole')
        if ($needRetry -and $alreadyWhole) {
            Write-Log $logPath "=== $(Now) attempt A (whole) exit=$code commits=$(if ($head0 -ne $head1) {'yes'} else {'none'}) editFail=$editFail - not retrying"
        } elseif ($needRetry) {
            Write-Log $logPath "=== $(Now) attempt A: exit=$code commits=$(if ($head0 -ne $head1) {'yes'} else {'none'}) editFail=$editFail -> retry with --edit-format whole"
            Write-Status $name $model 'running (retry whole)'
            $code = Run-Aider $model $t.FullName $files $ctx "$stem.b" 'whole' $logPath
            foreach ($side in @("$stem.b.out", "$stem.b.err")) {
                $sp = Join-Path $Logs $side
                if (Test-Path $sp) { Get-Content $sp -ErrorAction SilentlyContinue | Add-Content $logPath -Encoding UTF8 }
            }
            $head1 = Git-Out rev-parse HEAD
        }

        Git-Out add --all | Out-Null
        if (Git-Out status --porcelain) { Git-Out commit --message "driver: uncommitted changes after task $stem" | Out-Null; $head1 = Git-Out rev-parse HEAD }

        $changed = ($head0 -ne $head1)
        Mark-Task $name $logPath $code $changed $head1 $model
    } catch {
        Write-Log $logPath "=== $(Now) ERROR on $name : $_"
        try { Add-Content $failFile "$(Now) $name exception: $_" } catch {}
        Write-Status $name $(if ($model) { $model } else { '-' }) "error (continuing): $_"
        # continue the queue
    }
}

Write-Status '-' '-' 'finished or stopped (see done.txt / failed.txt)'
try { if ($script:KeepAwakeOk) { [void][Win32.Power]::SetThreadExecutionState([uint32]2147483648) } } catch {}
Remove-Item $lock -ErrorAction SilentlyContinue
