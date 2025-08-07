@echo off
echo ========================================
echo    FIX "NOT FOUND" ERROR
echo ========================================
echo.

echo 🔍 Diagnosing "Not Found" error...
echo.

echo 📋 Step 1: Checking project structure...
if not exist "src\main.jsx" (
    echo ❌ Critical file missing: src\main.jsx
    echo This is a critical React file. Project may be corrupted.
    pause
    exit /b 1
) else (
    echo ✅ src\main.jsx exists
)

if not exist "src\App.jsx" (
    echo ❌ Critical file missing: src\App.jsx
    pause
    exit /b 1
) else (
    echo ✅ src\App.jsx exists
)

if not exist "src\pages\HomePage.jsx" (
    echo ❌ Critical file missing: src\pages\HomePage.jsx
    pause
    exit /b 1
) else (
    echo ✅ src\pages\HomePage.jsx exists
)

echo.
echo 📦 Step 2: Fixing dependencies...
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo ❌ Failed to install dependencies
        pause
        exit /b 1
    )
) else (
    echo ✅ Dependencies exist
)

echo.
echo 🛑 Step 3: Stopping conflicting processes...
echo Stopping any running Node.js processes...
taskkill /f /im node.exe >nul 2>&1
timeout /t 3 /nobreak >nul

echo.
echo 🔧 Step 4: Clearing cache...
if exist ".vite" (
    echo Clearing Vite cache...
    rmdir /s /q .vite >nul 2>&1
)

echo.
echo 🚀 Step 5: Starting fresh frontend server...
echo.
echo 📱 Frontend will start at: http://localhost:5173
echo.
echo If you still see "Not Found":
echo 1. Make sure you're accessing http://localhost:5173 (not 5174)
echo 2. Try refreshing the page
echo 3. Check if the server console shows any errors
echo.

start "Yuscom Frontend - Fixed" cmd /k "echo Starting Yuscom Frontend... && npm run dev"

echo.
echo ⏳ Waiting for server to start...
timeout /t 5 /nobreak >nul

echo.
echo 🌐 Opening browser...
start http://localhost:5173

echo.
echo ✅ Fix completed!
echo.
echo If the problem persists:
echo 1. Check the frontend console window for errors
echo 2. Try accessing http://localhost:5173/register directly
echo 3. Run debug-frontend.bat for more detailed diagnosis
echo.
pause
