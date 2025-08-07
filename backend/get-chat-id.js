const TelegramBot = require('node-telegram-bot-api');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

console.log('🔍 Chat ID Finder untuk Telegram Bot...\n');

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!TELEGRAM_BOT_TOKEN) {
  console.error('❌ Bot token tidak ditemukan di .env');
  process.exit(1);
}

// Initialize bot with polling
const bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: true });

console.log('🤖 Bot aktif dan menunggu pesan...');
console.log('📱 Langkah-langkah:');
console.log('1. Buka Telegram dan cari: @Toplink514RegistrationBot');
console.log('2. Kirim pesan "/start" atau pesan apa saja ke bot');
console.log('3. Chat ID akan ditampilkan di sini');
console.log('4. Salin Chat ID dan update file .env');
console.log('5. Tekan Ctrl+C untuk menghentikan script ini\n');

// Listen for any message
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const chatType = msg.chat.type;
  const firstName = msg.from.first_name;
  const username = msg.from.username;
  
  console.log('📨 Pesan diterima!');
  console.log('👤 Dari:', firstName + (username ? ` (@${username})` : ''));
  console.log('💬 Chat Type:', chatType);
  console.log('🆔 Chat ID:', chatId);
  console.log('📝 Pesan:', msg.text);
  console.log('---');
  
  // Send confirmation
  bot.sendMessage(chatId, `✅ Chat ID Anda: ${chatId}\n\nGunakan Chat ID ini di file .env backend untuk konfigurasi Yuscom registration.`);
  
  console.log(`\n🎯 CHAT ID DITEMUKAN: ${chatId}`);
  console.log('📋 Update file backend/.env dengan:');
  console.log(`TELEGRAM_CHAT_ID=${chatId}`);
  console.log('\nTekan Ctrl+C untuk menghentikan...\n');
});

// Handle errors
bot.on('error', (error) => {
  console.error('❌ Bot error:', error.message);
});

// Handle polling errors
bot.on('polling_error', (error) => {
  console.error('❌ Polling error:', error.message);
});
