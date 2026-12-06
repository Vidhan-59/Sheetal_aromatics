# OPTIONAL: run /blog-post automatically on Monday, Wednesday and Friday at 09:30.
# Install only after several manual /blog-post runs have gone well and the claude-blog plugin works.
#   powershell -ExecutionPolicy Bypass -File scripts\blog\schedule.ps1           # install
#   powershell -ExecutionPolicy Bypass -File scripts\blog\schedule.ps1 -Remove   # uninstall
# Each run writes a draft to blog/drafts/ and a log to blog/runs/. Nothing is published automatically.
param([switch]$Remove)

$name = "Sheetal Blog Post"
if ($Remove) {
    if (Get-ScheduledTask -TaskName $name -ErrorAction SilentlyContinue) { Unregister-ScheduledTask -TaskName $name -Confirm:$false }
    "Removed '$name'."
    return
}
if (-not (Get-Command claude -ErrorAction SilentlyContinue)) { throw "The 'claude' command was not found on PATH." }

$script = Join-Path $PSScriptRoot "run-scheduled.ps1"
$root = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
$action = New-ScheduledTaskAction -Execute "powershell.exe" `
    -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$script`"" -WorkingDirectory $root
$trigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday, Wednesday, Friday -At 9:30am
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
    -ExecutionTimeLimit (New-TimeSpan -Hours 2) -MultipleInstances IgnoreNew
$principal = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Limited
Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $settings -Principal $principal `
    -Description "Sheetal Aromatics: writes one draft buyer guide (Mon/Wed/Fri). Review in blog/drafts, publish with npm run blog:publish." -Force | Out-Null
"Installed '$name': Mon/Wed/Fri 09:30. Drafts go to blog\drafts, logs to blog\runs."
