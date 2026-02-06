@echo off
chcp 65001 >nul
echo 正在重启后端服务器...
echo.

echo 步骤1: 停止旧的后端进程...
taskkill /F /IM node.exe 2>nul

echo 步骤2: 等待进程完全停止...
timeout /t 2 >nul

echo 步骤3: 启动新的后端服务器...
start "后端服务器" cmd /k "cd /d D:\MyCodes\vedioTool\server && node index.js"

timeout /t 3 >nul

echo.
echo 后端服务器已重启
echo 测试健康检查...
curl -s http://localhost:8080/health

echo.
pause