# Launches run-tasks.ps1 detached so it survives the calling session.
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$p = Start-Process -FilePath 'powershell.exe' -WindowStyle Minimized -PassThru `
     -ArgumentList @('-NoProfile','-ExecutionPolicy','Bypass','-File',(Join-Path $Root 'run-tasks.ps1'))
Write-Output "Started run-tasks.ps1 detached, PID $($p.Id)"
