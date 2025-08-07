// Simple test script to verify backend server
const http = require('http');

console.log('🧪 Testing Yuscom Backend Server...\n');

// Test health endpoint
const testHealth = () => {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5174,
      path: '/health',
      method: 'GET'
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          console.log('✅ Health Check:', result.status);
          console.log('📱 Telegram Bot:', result.telegram.botConfigured ? '✅ Configured' : '❌ Not configured');
          console.log('💬 Chat ID:', result.telegram.chatConfigured ? '✅ Configured' : '❌ Not configured');
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });
    });

    req.on('error', (error) => {
      console.log('❌ Backend server is not running!');
      console.log('💡 Run: npm run dev in the backend directory');
      reject(error);
    });

    req.end();
  });
};

// Test registration endpoint
const testRegistration = () => {
  return new Promise((resolve, reject) => {
    const testData = JSON.stringify({
      serverName: 'Test Server',
      ownerName: 'Test Owner',
      ownerAddress: 'Test Address',
      phoneNumber: '081234567890',
      telegramUsername: '@testuser',
      ipAddress: '192.168.1.1',
      jabberId: 'test@example.com',
      reportUrl: 'https://example.com',
      transactionPin: '1234',
      ipPassword: 'testpass'
    });

    const options = {
      hostname: 'localhost',
      port: 5174,
      path: '/register',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(testData)
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          if (res.statusCode === 200) {
            console.log('✅ Registration Test: SUCCESS');
            console.log('📝 Message:', result.message);
          } else {
            console.log('⚠️ Registration Test: FAILED');
            console.log('❌ Error:', result.error);
          }
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });
    });

    req.on('error', (error) => {
      console.log('❌ Registration test failed:', error.message);
      reject(error);
    });

    req.write(testData);
    req.end();
  });
};

// Run tests
async function runTests() {
  try {
    await testHealth();
    console.log('\n🧪 Testing registration endpoint...');
    await testRegistration();
    console.log('\n✅ All tests completed!');
    console.log('\n📋 Next steps:');
    console.log('1. Start your React frontend: npm start');
    console.log('2. Open http://localhost:3000/register');
    console.log('3. Fill out the registration form');
    console.log('4. Check your Telegram for the message');
  } catch (error) {
    console.log('\n❌ Tests failed:', error.message);
    process.exit(1);
  }
}

runTests();
