@echo off
chcp 65001 >nul
echo =========================================
echo 测试后端服务器
echo =========================================
echo.

echo [1/2] 正在启动后端服务器...
cd server
start "后端服务器（测试）" cmd /k "npm start"

timeout /t 5 >nul

echo [2/2] 测试健康检查接口...
echo.

curl -s http://localhost:8080/health

echo.
echo.
echo 如果看到 {"status":"ok","message":"服务器运行正常"} 则表示后端正常启动！
echo.
pause