# 注册 Windows 每日定时自动更新任务（默认每天早上 08:30 静默抓取并刷新静态 HTML 看板）
param(
    [string]$Time = "08:30",
    [switch]$Uninstall
)

$TaskName = "PollutionStandardsDashboardAutoUpdate"
$ProjectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ScriptPath = Join-Path $ProjectDir "scripts\run_update.mjs"
$NodeExe = (Get-Command node -ErrorAction Stop).Source

if ($Uninstall) {
    Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue
    Write-Host "已取消定时更新任务: $TaskName" -ForegroundColor Yellow
    exit 0
}

$Action = New-ScheduledTaskAction -Execute $NodeExe -Argument "`"$ScriptPath`"" -WorkingDirectory $ProjectDir
$Trigger = New-ScheduledTaskTrigger -Daily -At $Time
$Settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable

Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Trigger -Settings $Settings -Description "每日自动抓取生态环境部及全国31省地方标准，更新污染源标准规范静态看板" -Force | Out-Null

Write-Host "✅ 已成功注册每日定时更新任务！" -ForegroundColor Green
Write-Host "   任务名称: $TaskName"
Write-Host "   执行时间: 每天 $Time（开机错过时间会自动补跑）"
Write-Host "   输出看板: $(Join-Path $ProjectDir 'output\污染源标准规范监控看板.html')"
Write-Host "   如需卸载: powershell -ExecutionPolicy Bypass -File .\配置定时更新任务.ps1 -Uninstall"
