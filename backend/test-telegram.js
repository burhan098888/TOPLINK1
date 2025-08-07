const TelegramBot = require('node-telegram-bot-api');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

console.log('🔍 Testing Telegram Bot Configuration...\n');

// Get credentials
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

console.log('📋 Configuration:');
console.log(`Bot Token: ${TELEGRAM_BOT_TOKEN ? TELEGRAM_BOT_TOKEN.substring(0, 10) + '...' : '❌ Not found'}`);
console.log(`Chat ID: ${TELEGRAM_CHAT_ID || '❌ Not found'}\n`);

if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
  console.error('❌ Error: Missing Telegram credentials in .env file');
  console.log('📝 Make sure your .env file contains:');
  console.log('   TELEGRAM_BOT_TOKEN=your_bot_token');
  console.log('   TELEGRAM_CHAT_ID=your_chat_id');
  process.exit(1);
}

// Initialize bot
const bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: false });

async function testTelegramBot() {
  try {
    console.log('🤖 Testing bot info...');
    const botInfo = await bot.getMe();
    console.log(`✅ Bot connected: @${botInfo.username} (${botInfo.first_name})\n`);

    console.log('📨 Sending test message...');
    const testMessage = `🧪 *TEST MESSAGE*

📅 *Waktu:* ${new Date().toLocaleString('id-ID', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })}

✅ Telegram bot berfungsi dengan baik!
Sistem registrasi Yuscom siap digunakan.`;

    await bot.sendMessage(TELEGRAM_CHAT_ID, testMessage, {
      parse_mode: 'Markdown'
    });

    console.log('✅ Test message sent successfully!');
    console.log('🎉 Telegram bot configuration is working properly.\n');
    
  } catch (error) {
    console.error('❌ Telegram bot test failed:');
    console.error('Error:', error.message);
    
    if (error.response && error.response.body) {
      const telegramError = error.response.body;
      console.error('Telegram API Error:', telegramError);
      
      if (telegramError.error_code === 400) {
        console.log('\n💡 Possible solutions:');
        console.log('   - Check if bot token is correct');
        console.log('   - Verify chat ID format (should be a number)');
      }
      
      if (telegramError.error_code === 403) {
        console.log('\n💡 Possible solutions:');
        console.log('   - Add the bot to your chat/group');
        console.log('   - Make sure bot has permission to send messages');
        console.log('   - Start a conversation with the bot first');
      }
    }
    
    console.log('\n📚 Troubleshooting steps:');
    console.log('1. Verify bot token from @BotFather');
    console.log('2. Get correct chat ID from @userinfobot');
    console.log('3. Add bot to your chat/group');
    console.log('4. Send /start to the bot');
    
    process.exit(1);
  }
}

// Run the test
testTelegramBot();
