@echo off
echo ========================================
echo    TOPLINK REQUIREMENTS CHECK
echo ========================================
echo.

echo 🔍 Checking system requirements...
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    goto :error
) else (
    echo ✅ Node.js version:
    node --version
)

echo.
echo Checking npm installation...
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed or not in PATH
    goto :error
) else (
    echo ✅ npm version:
    npm --version
)

echo.
echo 🔍 Checking project structure...
if not exist "backend" (
    echo ❌ Backend directory not found
    goto :error
) else (
    echo ✅ Backend directory exists
)

if not exist "src" (
    echo ❌ Frontend src directory not found
    goto :error
) else (
    echo ✅ Frontend src directory exists
)

if not exist "backend\package.json" (
    echo ❌ Backend package.json not found
    goto :error
) else (
    echo ✅ Backend package.json exists
)

if not exist "package.json" (
    echo ❌ Frontend package.json not found
    goto :error
) else (
    echo ✅ Frontend package.json exists
)

echo.
echo ✅ All requirements check passed!
echo You can now run setup-and-run.bat to start the application.
echo.
goto :end

:error
echo.
echo ❌ Requirements check failed!
echo Please fix the issues above before running the application.
echo.

:end
echo Press any key to close...
pause >nul
