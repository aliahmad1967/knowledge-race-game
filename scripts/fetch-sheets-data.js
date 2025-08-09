// Script to fetch data from Google Sheets and create local database
// Run with: node scripts/fetch-sheets-data.js

import fs from 'fs';
import { google } from 'googleapis';

// Google Sheets configuration
const SHEET_IDS = {
  questions: '1UOYnljmKP5bXdDFkbaTLfwE8yRCbePAVar0Yr4uIdD0',
  categories: '12MP91U3-JAPPqcGLQ00HkvnqweeEeIxWOMbD8iX-ivA',
  metadata: '1jaGOeX46-TATHFpx-fGIZu5aYV_RPUD_fOtsOBYVdh4'
};

const RANGES = {
  questions: 'Sheet1!A:J',
  categories: 'Sheet1!A:C',
  metadata: 'Sheet1!A:B'
};

async function fetchSheetsData() {
  try {
    console.log('🔍 Fetching data from Google Sheets...');
    
    // Load service account credentials
    let credentials;
    if (fs.existsSync('./service-account.json')) {
      credentials = JSON.parse(fs.readFileSync('./service-account.json', 'utf8'));
      console.log('✅ Service account credentials loaded');
    } else {
      console.log('❌ service-account.json not found');
      console.log('Please create service-account.json with your Google service account credentials');
      return;
    }

    // Initialize Google Sheets API
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly']
    });

    const sheets = google.sheets({
      version: 'v4',
      auth
    });

    // Fetch questions data
    console.log('📋 Fetching questions...');
    const questionsResponse = await sheets.spreadsheets.values.get({
      spreadsheetId: SHEET_IDS.questions,
      range: RANGES.questions,
    });

    const questionsRows = questionsResponse.data.values;
    if (!questionsRows || questionsRows.length === 0) {
      console.log('❌ No questions found in the sheet');
      return;
    }

    // Parse questions data
    const questions = questionsRows.slice(1).map((row, index) => ({
      id: index + 1,
      zone_type: row[0] || 'general_info',
      question_text: row[1] || '',
      option_a: row[2] || '',
      option_b: row[3] || '',
      option_c: row[4] || '',
      option_d: row[5] || '',
      correct_answer: row[6] || 'A',
      difficulty_level: row[7] || 'medium',
      generated_date: new Date().toISOString().split('T')[0],
      is_used: false,
    })).filter(q => q.question_text && q.option_a && q.option_b && q.option_c && q.option_d);

    console.log(`✅ Found ${questions.length} questions`);

    // Fetch categories data
    console.log('📂 Fetching categories...');
    const categoriesResponse = await sheets.spreadsheets.values.get({
      spreadsheetId: SHEET_IDS.categories,
      range: RANGES.categories,
    });

    const categoriesRows = categoriesResponse.data.values;
    const categories = categoriesRows ? categoriesRows.slice(1).map(row => ({
      id: row[0],
      name: row[1],
      description: row[2] || ''
    })) : [];

    console.log(`✅ Found ${categories.length} categories`);

    // Fetch metadata
    console.log('📊 Fetching metadata...');
    const metadataResponse = await sheets.spreadsheets.values.get({
      spreadsheetId: SHEET_IDS.metadata,
      range: RANGES.metadata,
    });

    const metadataRows = metadataResponse.data.values;
    const metadata = metadataRows ? metadataRows.slice(1).reduce((acc, row) => {
      if (row[0] && row[1]) {
        acc[row[0]] = row[1];
      }
      return acc;
    }, {}) : {};

    console.log(`✅ Found ${Object.keys(metadata).length} metadata entries`);

    // Create local database
    const localDB = {
      questions,
      categories,
      metadata,
      lastUpdated: new Date().toISOString(),
      totalQuestions: questions.length,
      totalCategories: categories.length
    };

    // Save to file
    const outputPath = './src/shared/localDatabase.json';
    fs.writeFileSync(outputPath, JSON.stringify(localDB, null, 2));
    
    console.log(`\n🎉 Successfully created local database at ${outputPath}`);
    console.log(`📊 Database contains:`);
    console.log(`   - ${questions.length} questions`);
    console.log(`   - ${categories.length} categories`);
    console.log(`   - ${Object.keys(metadata).length} metadata entries`);
    
    // Show sample data
    if (questions.length > 0) {
      console.log('\n📋 Sample question:');
      console.log(JSON.stringify(questions[0], null, 2));
    }

  } catch (error) {
    console.error('❌ Error fetching data:', error.message);
    console.log('\n🔧 Make sure to:');
    console.log('1. Share your Google Sheets with the service account');
    console.log('2. Check that the sheet structure matches the expected format');
    console.log('3. Verify the service account has read access');
  }
}

// Run the script
fetchSheetsData(); 