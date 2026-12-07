# Launches run-tasks.ps1 hidden (survives the calling session) and a watchdog
# that restarts the driver if it dies with work still remaining.
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Watch = Join-Path $Root 'watch-driver.ps1'
$p = Start-Process -FilePath 'powershell.exe' -WindowStyle Hidden -PassThru `
     -ArgumentList @('-NoProfile','-ExecutionPolicy','Bypass','-File',(Join-Path $Root 'run-tasks.ps1'))
Write-Output "Started run-tasks.ps1 hidden, PID $($p.Id)"
$w = Start-Process -FilePath 'powershell.exe' -WindowStyle Hidden -PassThru `
     -ArgumentList @('-NoProfile','-ExecutionPolicy','Bypass','-File',$Watch)
Write-Output "Started watch-driver.ps1 hidden, PID $($w.Id)"
