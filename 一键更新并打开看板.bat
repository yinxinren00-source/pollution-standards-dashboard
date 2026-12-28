@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo 正在联网更新污染源环境监测法规与标准数据（含全国31省地方标准）...
echo.
node "%~dp0scripts\run_update.mjs"

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [错误] 更新脚本执行失败，请检查网络连接或 Node.js 环境。
    pause
    exit /b 1
)

echo.
echo 正在浏览器中打开最新看板...
start "" "%~dp0output\污染源标准规范监控看板.html"
echo.
echo 如需关闭此窗口，请按任意键...
pause >nul
