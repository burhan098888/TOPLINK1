@echo off
echo ========================================
echo    TELEGRAM CHAT ID FINDER
echo ========================================
echo.

echo 🔍 Mencari Chat ID yang benar untuk bot Telegram...
echo.

echo 📋 Bot yang akan digunakan: @Toplink514RegistrationBot
echo 🤖 Bot Token: 8403958061:AAHHErxlhp15Sw_7WDdX6hKbSk4lD56-i78
echo.

echo 📱 LANGKAH-LANGKAH:
echo 1. Buka Telegram di HP/Desktop
echo 2. Cari: @Toplink514RegistrationBot
echo 3. Kirim pesan "/start" ke bot
echo 4. Chat ID akan muncul di console ini
echo 5. Salin Chat ID dan tekan Ctrl+C untuk stop
echo.

cd backend
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)

echo.
echo 🚀 Menjalankan Chat ID Finder...
echo Kirim pesan ke bot sekarang!
echo.

node get-chat-id.js

echo.
pause
