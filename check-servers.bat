@echo off
echo ========================================
echo    CHECK TOPLINK SERVERS STATUS
echo ========================================
echo.

echo 🔍 Checking if Yuscom servers are running...
echo.

echo 📋 Checking Node.js processes...
tasklist /fi "imagename eq node.exe" /fo table >nul 2>&1
if errorlevel 1 (
    echo ❌ No Node.js processes found
    echo.
    echo 💡 Servers are not running. Use start-both-servers.bat to start them.
) else (
    echo ✅ Node.js processes found:
    tasklist /fi "imagename eq node.exe" /fo table
)

echo.
echo 📋 Testing server endpoints...
echo.

echo 🔧 Backend Server (Port 5174):
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:5174/api/health' -UseBasicParsing -TimeoutSec 5; Write-Host '✅ Backend is running and accessible'; Write-Host 'Health Status:' ($response.Content | ConvertFrom-Json).status } catch { Write-Host '❌ Backend is not accessible' }"

echo.
echo 📱 Frontend Server (Port 5173):
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:5173' -UseBasicParsing -TimeoutSec 5; Write-Host '✅ Frontend is running and accessible'; Write-Host 'Status Code:' $response.StatusCode } catch { Write-Host '❌ Frontend is not accessible' }"

echo.
echo 📋 Port Usage Check:
echo.
echo Checking port 5173 (Frontend):
netstat -an | findstr :5173 >nul
if errorlevel 1 (
    echo ❌ Port 5173 is not in use
) else (
    echo ✅ Port 5173 is in use
    netstat -an | findstr :5173
)

echo.
echo Checking port 5174 (Backend):
netstat -an | findstr :5174 >nul
if errorlevel 1 (
    echo ❌ Port 5174 is not in use
) else (
    echo ✅ Port 5174 is in use
    netstat -an | findstr :5174
)

echo.
echo 📊 Summary:
echo.
echo 🎯 If both servers show ✅:
echo   - Application is ready to use
echo   - Access: http://localhost:5173
echo.
echo 🎯 If any server shows ❌:
echo   - Run: start-both-servers.bat
echo   - Or check individual servers
echo.
echo 🔧 Available commands:
echo   - start-both-servers.bat    (Start both servers)
echo   - restart-frontend.bat      (Restart frontend only)
echo   - test-connection-full.bat  (Test full connection)
echo   - test-telegram.bat         (Test Telegram bot)
echo.
pause
