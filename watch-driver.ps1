# Restarts run-tasks.ps1 if the driver is not running and tasks remain (not in logs\done.txt),
# even if the previous driver finished its queue cleanly (e.g. new task files were added later).
# Failed tasks are not retried unless their line is removed from failed/done bookkeeping by a human.
# Stops only when logs\stop-watchdog.txt exists or when no tasks remain.
$ErrorActionPreference = 'Continue'
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Logs = Join-Path $Root 'logs'
$Lock = Join-Path $Logs 'driver.lock'
$Stop = Join-Path $Logs 'stop-watchdog.txt'
New-Item -ItemType Directory -Force -Path $Logs | Out-Null
Set-Content -Path (Join-Path $Logs 'watchdog.pid') -Value $PID -Encoding ASCII

function Remaining {
    $done = @()
    if (Test-Path (Join-Path $Logs 'done.txt')) { $done = @(Get-Content (Join-Path $Logs 'done.txt') | Where-Object { $_.Trim() }) }
    $tasks = @(Get-ChildItem (Join-Path $Root 'tasks\*.md') | ForEach-Object { $_.Name })
    return @($tasks | Where-Object { $done -notcontains $_ })
}
function Driver-Alive {
    if (-not (Test-Path $Lock)) { return $false }
    $old = (Get-Content $Lock -ErrorAction SilentlyContinue | Select-Object -First 1)
    $id = 0
    if (-not [int]::TryParse("$old", [ref]$id)) { return $false }
    return [bool](Get-Process -Id $id -ErrorAction SilentlyContinue)
}

while (-not (Test-Path $Stop)) {
    Start-Sleep -Seconds 60
    if (Test-Path $Stop) { break }
    $left = Remaining
    if ($left.Count -eq 0) { continue }
    if (Driver-Alive) { continue }
    $msg = "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') watchdog: driver not running, $($left.Count) tasks left, restarting"
    Add-Content (Join-Path $Logs 'watchdog.log') $msg
    Start-Sleep -Seconds 15
    if (Driver-Alive) { continue }
    Start-Process -FilePath 'powershell.exe' -WindowStyle Hidden `
        -ArgumentList @('-NoProfile','-ExecutionPolicy','Bypass','-File',(Join-Path $Root 'run-tasks.ps1'))
    Start-Sleep -Seconds 20
}
Remove-Item (Join-Path $Logs 'watchdog.pid') -ErrorAction SilentlyContinue
