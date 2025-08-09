// Script to update local database from Google Sheets
// Run with: node scripts/update-database.js

import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function updateDatabase() {
  try {
    console.log('🔄 Updating local database from Google Sheets...');
    
    // Run the fetch script
    const { stdout, stderr } = await execAsync('node scripts/fetch-sheets-data.js');
    
    if (stderr) {
      console.error('Error:', stderr);
    }
    
    console.log('Output:', stdout);
    console.log('\n✅ Database update completed!');
    console.log('📝 You can now restart your development server to use the new data.');
    
  } catch (error) {
    console.error('❌ Error updating database:', error.message);
    console.log('\n🔧 Make sure to:');
    console.log('1. Share your Google Sheets with the service account');
    console.log('2. Check that service-account.json exists');
    console.log('3. Verify the sheet structure matches the expected format');
  }
}

// Run the update
updateDatabase(); 