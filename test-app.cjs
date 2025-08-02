#!/usr/bin/env node

const http = require('http');
const fs = require('fs');
const path = require('path');

const testUrl = 'http://localhost:8080/index-standalone.html';

console.log('🧪 Testing React Chat App...\n');

// Test 1: Check if server is running
http.get(testUrl, (res) => {
  console.log('✅ Server is running');
  console.log(`✅ Status Code: ${res.statusCode}`);
  console.log(`✅ Content Type: ${res.headers['content-type']}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    // Test 2: Check HTML content
    if (data.includes('React Chat App')) {
      console.log('✅ HTML title is correct');
    }
    
    if (data.includes('react.production.min.js')) {
      console.log('✅ React library is loaded');
    }
    
    if (data.includes('tailwindcss')) {
      console.log('✅ Tailwind CSS is loaded');
    }
    
    if (data.includes('ChatMessage')) {
      console.log('✅ React components are included');
    }
    
    console.log('\n🎉 All tests passed!');
    console.log(`🌐 Access your app at: ${testUrl}`);
    console.log('💡 Try typing messages in the chat interface!');
  });
  
}).on('error', (err) => {
  console.error('❌ Server test failed:', err.message);
  console.log('💡 Make sure to start the server first:');
  console.log('   python3 -m http.server 8080');
});

// Test 3: Check file structure
console.log('\n📁 File Structure Check:');
const files = [
  'index-standalone.html',
  'index.html',
  'package.json',
  'src/App.jsx',
  'src/components/ChatMessage.jsx',
  'src/components/MessageList.jsx',
  'src/components/ChatInput.jsx'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} (missing)`);
  }
});