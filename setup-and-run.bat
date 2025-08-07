@echo off
echo ========================================
echo    TOPLINK SETUP AND RUN
echo ========================================
echo.

echo 🔧 Step 1: Installing backend dependencies...
cd backend
echo Current directory: %CD%
if not exist node_modules (
    echo Installing backend Node.js packages...
    call npm install
    if errorlevel 1 (
        echo ❌ Failed to install backend dependencies
        pause
        exit /b 1
    )
    echo ✅ Backend dependencies installed successfully
) else (
    echo ✅ Backend dependencies already installed
)

echo.
echo 🔧 Step 2: Installing frontend dependencies...
cd ..
echo Current directory: %CD%
if not exist node_modules (
    echo Installing frontend packages...
    call npm install
    if errorlevel 1 (
        echo ❌ Failed to install frontend dependencies
        pause
        exit /b 1
    )
    echo ✅ Frontend dependencies installed successfully
) else (
    echo ✅ Frontend dependencies already installed
)

echo.
echo 🚀 Step 3: Starting backend server...
cd backend
start "Yuscom Backend" cmd /k "echo Starting backend server... && npm run dev"

echo.
echo ⏳ Waiting 5 seconds for backend to initialize...
timeout /t 5 /nobreak >nul

echo.
echo 🚀 Step 4: Starting frontend server...
cd ..
start "Yuscom Frontend" cmd /k "echo Starting frontend server... && npm run dev"

echo.
echo ⏳ Waiting 3 seconds for frontend to initialize...
timeout /t 3 /nobreak >nul

echo.
echo ✅ Setup completed! Both servers should be running now.
echo.
echo 📱 Frontend: http://localhost:5173
echo 🔧 Backend:  http://localhost:5174
echo 📋 Health:   http://localhost:5174/api/health
echo.
echo Opening test page...
start http://localhost:5173
echo.
echo Press any key to close this setup window...
pause >nul
