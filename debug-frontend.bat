@echo off
echo ========================================
echo        TOPLINK FRONTEND DEBUG
echo ========================================
echo.

echo 🔍 Checking frontend files and dependencies...
echo.

echo 📋 Checking main files:
if exist "src\main.jsx" (
    echo ✅ src\main.jsx exists
) else (
    echo ❌ src\main.jsx missing
)

if exist "src\App.jsx" (
    echo ✅ src\App.jsx exists
) else (
    echo ❌ src\App.jsx missing
)

if exist "index.html" (
    echo ✅ index.html exists
) else (
    echo ❌ index.html missing
)

if exist "package.json" (
    echo ✅ package.json exists
) else (
    echo ❌ package.json missing
)

echo.
echo 📦 Checking dependencies:
if exist "node_modules" (
    echo ✅ node_modules exists
) else (
    echo ❌ node_modules missing - installing...
    call npm install
)

echo.
echo 🔧 Checking pages:
if exist "src\pages\HomePage.jsx" (
    echo ✅ HomePage.jsx exists
) else (
    echo ❌ HomePage.jsx missing
)

if exist "src\pages\RegistrationPage.jsx" (
    echo ✅ RegistrationPage.jsx exists
) else (
    echo ❌ RegistrationPage.jsx missing
)

echo.
echo 🚀 Starting frontend in debug mode...
echo.
echo If you see "Not Found" error, it might be:
echo 1. Wrong URL - try http://localhost:5173 (not 5174)
echo 2. Frontend server not starting properly
echo 3. Missing dependencies
echo.

npm run dev

echo.
pause
