@echo off
chcp 65001 >nul
echo =========================================
echo 启动视频工具项目
echo =========================================
echo.

echo [1/3] 正在启动后端服务器...
start "后端服务器" cmd /k "cd server && npm start"

timeout /t 3 >nul

echo [2/3] 正在启动前端开发服务器...
start "前端开发服务器" cmd /k "npm run dev"

echo [3/3] 服务启动中...
echo.
echo 前端地址: http://localhost:5173
echo 后端地址: http://localhost:8080
echo.
echo 按任意键关闭此窗口（服务将继续运行）...
pause >nul