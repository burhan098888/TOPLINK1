@echo off
echo ========================================
echo    UPDATE TELEGRAM CHAT ID
echo ========================================
echo.

echo 📝 Script ini akan membantu update Chat ID di file .env
echo.

set /p CHAT_ID="Masukkan Chat ID yang baru: "

if "%CHAT_ID%"=="" (
    echo ❌ Chat ID tidak boleh kosong!
    pause
    exit /b 1
)

echo.
echo 🔄 Updating Chat ID ke: %CHAT_ID%

cd backend

echo TELEGRAM_BOT_TOKEN=8403958061:AAHHErxlhp15Sw_7WDdX6hKbSk4lD56-i78 > .env
echo TELEGRAM_CHAT_ID=%CHAT_ID% >> .env

echo.
echo ✅ Chat ID berhasil diupdate!
echo.
echo 📋 File backend/.env sekarang berisi:
type .env
echo.

echo 🧪 Ingin test Telegram bot sekarang? (Y/N)
set /p TEST_NOW=
if /i "%TEST_NOW%"=="Y" (
    echo.
    echo 🚀 Testing Telegram bot...
    node test-telegram.js
)

echo.
echo ✅ Selesai! Anda bisa menjalankan aplikasi dengan: setup-and-run.bat
pause
