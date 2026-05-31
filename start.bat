@echo off
echo ====================================================
echo Starting Farmer Marketplace Management System...
echo ====================================================

cd backend

echo.
echo [1/3] Installing backend dependencies...
call npm install

echo.
echo [2/3] Initializing MySQL Database...
echo Make sure your local MySQL server is running!
node initDb.js

echo.
echo [3/3] Starting backend server and opening frontend...
start cmd /k "npm start"

cd ../frontend
start index.html

echo.
echo All done! You can close this window.
pause
