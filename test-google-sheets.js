// Test script for Google Sheets integration
// Run with: node test-google-sheets.js

import fs from 'fs';

async function testGoogleSheets() {
  try {
    console.log('🔍 Testing Google Sheets configuration...');
    
    // Check if service account file exists
    if (fs.existsSync('./service-account.json')) {
      console.log('✅ service-account.json found');
      
      const credentials = JSON.parse(fs.readFileSync('./service-account.json', 'utf8'));
      console.log('✅ Service account credentials loaded');
      console.log('📧 Service account email:', credentials.client_email);
      
      console.log('\n🎉 Service account configuration is ready!');
      console.log('🔧 To complete the setup:');
      console.log('1. Share your Google Sheets with:', credentials.client_email);
      console.log('2. Give the service account Editor permissions');
      console.log('3. The game will use fallback questions until Google Sheets is configured');
      
    } else {
      console.log('❌ service-account.json not found');
      console.log('\n📝 The game will work with fallback questions');
    }
    
  } catch (error) {
    console.error('❌ Error testing configuration:', error.message);
  }
}

// Run the test
testGoogleSheets(); 