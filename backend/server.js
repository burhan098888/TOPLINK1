const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const TelegramBot = require('node-telegram-bot-api');
const bodyParser = require('body-parser');


dotenv.config();

const app = express();
const port = process.env.PORT || 5174;


const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;


if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
  console.error('❌ Error: TELEGRAM_BOT_TOKEN atau TELEGRAM_CHAT_ID tidak ditemukan di file .env');
  console.log('📝 Pastikan file .env berisi:');
  console.log('   TELEGRAM_BOT_TOKEN=your_bot_token');
  console.log('   TELEGRAM_CHAT_ID=your_chat_id');
  process.exit(1);
}


const bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: false });


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:3000', 'http://127.0.0.1:5173'],
  credentials: true
}));


app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Toplink Backend Server is running',
    timestamp: new Date().toISOString(),
    telegram: {
      botConfigured: !!TELEGRAM_BOT_TOKEN,
      chatConfigured: !!TELEGRAM_CHAT_ID
    }
  });
});


app.post('/api/register', async (req, res) => {
  try {
    const data = req.body;
    
    
    if (!data.serverName || !data.ownerName || !data.phoneNumber) {
      return res.status(400).json({ 
        success: false,
        error: 'Nama server, owner, dan nomor HP wajib diisi.' 
      });
    }

    // Format message for Telegram
    const message = `
🔔 *PENDAFTARAN BARU YUSCOM*

👤 *Informasi Owner:*
• Nama: ${data.ownerName}
• Alamat: ${data.ownerAddress}
• No. HP: ${data.phoneNumber}
• Telegram: ${data.telegramUsername}

🖥️ *Informasi Server:*
• Nama Server/Aplikasi: ${data.serverName}
• IP Address: ${data.ipAddress}
• Jabber ID: ${data.jabberId}
• URL Report: ${data.reportUrl}

🔐 *Keamanan:*
• PIN Transaksi: ||${data.transactionPin}||
• IP Password: ||${data.ipPassword}||

📅 *Waktu Pendaftaran:* ${new Date().toLocaleString('id-ID', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })}

---
*Mohon segera diverifikasi dalam 1x24 jam*
    `.trim();

    // Send message to Telegram
    await bot.sendMessage(TELEGRAM_CHAT_ID, message, {
      parse_mode: 'Markdown'
    });

    console.log(`✅ Pendaftaran baru dari: ${data.ownerName} - ${data.serverName}`);
    
    res.status(200).json({ 
      success: true, 
      message: 'Pendaftaran berhasil dikirim! Data Anda telah diterima dan akan diverifikasi dalam 1x24 jam.',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Error processing registration:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      response: error.response?.body
    });
    
    // Handle specific Telegram errors
    if (error.code === 'ETELEGRAM' || error.message.includes('ETELEGRAM')) {
      return res.status(500).json({ 
        success: false,
        error: 'Gagal mengirim pesan ke Telegram. Periksa konfigurasi bot.' 
      });
    }
    
    // Handle Telegram API errors
    if (error.response && error.response.body) {
      const telegramError = error.response.body;
      console.error('Telegram API Error:', telegramError);
      
      if (telegramError.error_code === 400) {
        return res.status(500).json({ 
          success: false,
          error: 'Bot token tidak valid atau chat ID salah.' 
        });
      }
      
      if (telegramError.error_code === 403) {
        return res.status(500).json({ 
          success: false,
          error: 'Bot tidak memiliki akses ke chat. Pastikan bot sudah ditambahkan ke grup atau chat.' 
        });
      }
    }
    
    // Handle network errors
    if (error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND') {
      return res.status(500).json({ 
        success: false,
        error: 'Tidak dapat terhubung ke Telegram API. Periksa koneksi internet.' 
      });
    }
    
    res.status(500).json({ 
      success: false,
      error: 'Terjadi kesalahan saat memproses pendaftaran. Silakan coba lagi.',
      debug: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint tidak ditemukan'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(500).json({
    success: false,
    error: 'Terjadi kesalahan server internal'
  });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Yuscom Backend Server berjalan di http://localhost:${port}`);
  console.log(`📱 Telegram Bot: ${TELEGRAM_BOT_TOKEN ? '✅ Configured' : '❌ Not configured'}`);
  console.log(`💬 Chat ID: ${TELEGRAM_CHAT_ID ? '✅ Configured' : '❌ Not configured'}`);
  console.log(`🌐 CORS: Allowing localhost:3000, localhost:5173`);
  console.log(`📋 Endpoints:`);
  console.log(`   GET  /api/health   - Health check`);
  console.log(`   POST /api/register - Registration endpoint`);
});

module.exports = app;