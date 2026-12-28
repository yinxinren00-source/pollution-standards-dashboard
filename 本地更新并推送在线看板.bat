@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo [1/3] 正在本地抓取生态环境部与全国31省地方标准数据...
node "%~dp0scripts\run_update.mjs"
if %ERRORLEVEL% NEQ 0 (
    echo [错误] 抓取失败，请检查网络连接。
    pause
    exit /b 1
)

echo.
echo [2/3] 正在同步云端记录并提交最新快照与在线看板页面...
git pull --rebase origin main
git add data/ docs/index.html config/watchlist.json
git diff --cached --quiet
if %ERRORLEVEL% EQU 0 (
    echo 数据与上次一致，无需推送。
) else (
    for /f "tokens=1-3 delims=/ " %%a in ('date /t') do set TODAY=%%a-%%b-%%c
    git commit -m "chore: 本地手动更新标准看板 (%TODAY%)"
    echo.
    echo [3/3] 正在推送到 GitHub（推送完成后约 30 秒在线网址自动更新）...
    git push origin main
    if %ERRORLEVEL% NEQ 0 (
        echo [提示] 推送失败，请检查 GitHub 网络连接或登录凭据。
        pause
        exit /b 1
    )
    echo.
    echo ✅ 已成功推送！在线看板将在约 30 秒内刷新完成。
)
pause
