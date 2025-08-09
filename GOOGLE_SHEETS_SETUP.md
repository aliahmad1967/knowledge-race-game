# Google Sheets Database Setup

This guide explains how to set up Google Sheets as a database for the Knowledge Race Game using Google Service Account authentication.

## Prerequisites

1. **Google Cloud Project**: You need a Google Cloud Project with the Google Sheets API enabled
2. **Service Account**: A Google Service Account with access to Google Sheets API
3. **Google Sheets**: The three Google Sheets you provided

## Setup Steps

### 1. Enable Google Sheets API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Sheets API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click "Enable"

### 2. Create Service Account

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "Service Account"
3. Fill in the service account details:
   - Name: `knowledge-race-game`
   - Description: `Service account for Knowledge Race Game`
4. Click "Create and Continue"
5. Skip the optional steps and click "Done"
6. Click on the created service account
7. Go to "Keys" tab
8. Click "Add Key" > "Create new key"
9. Choose "JSON" format
10. Download the JSON file (this is your service account key)

### 3. Share Google Sheets with Service Account

1. Open each of your Google Sheets
2. Click "Share" button
3. Add the service account email (found in the JSON file under `client_email`) as an editor
4. The email will look like: `knowledge-race-game@knowledge-race-game.iam.gserviceaccount.com`

### 4. Configure Google Sheets

Make sure your Google Sheets have the following structure:

#### Questions Sheet (ID: 1UOYnljmKP5bXdDFkbaTLfwE8yRCbePAVar0Yr4uIdD0)
```
| Zone Type | Question Text | Option A | Option B | Option C | Option D | Correct Answer | Difficulty |
|-----------|---------------|----------|----------|----------|----------|----------------|------------|
| science   | Question text | Option A | Option B | Option C | Option D | A              | medium     |
```

#### Categories Sheet (ID: 12MP91U3-JAPPqcGLQ00HkvnqweeEeIxWOMbD8iX-ivA)
```
| ID | Name | Description |
|----|------|-------------|
| 1  | Science | Science questions |
```

#### Metadata Sheet (ID: 1jaGOeX46-TATHFpx-fGIZu5aYV_RPUD_fOtsOBYVdh4)
```
| Key | Value |
|-----|-------|
| version | 1.0 |
| last_updated | 2024-01-01 |
```

### 5. Configure Service Account Key

You have two options:

#### Option A: Use Local File (Development)
1. Save the downloaded JSON file as `service-account.json` in your project root
2. The application will automatically use this file

#### Option B: Use Environment Variable (Production)
1. Convert the JSON to a single line (remove newlines)
2. Set it as an environment variable:
   ```bash
   export GOOGLE_SERVICE_ACCOUNT_KEY='{"type":"service_account",...}'
   ```

### 6. Test the Integration

```bash
# Test with local file
node test-google-sheets.js

# Or test with environment variable
export GOOGLE_SERVICE_ACCOUNT_KEY='your_json_here'
node test-google-sheets.js
```

### 7. Deploy to Cloudflare Workers

For production deployment, use Cloudflare Workers secrets:

```bash
# Set the service account key as a secret
wrangler secret put GOOGLE_SERVICE_ACCOUNT_KEY

# Deploy
npm run build
wrangler deploy
```

## API Endpoints

The following endpoints are now available:

- `POST /api/questions/generate` - Generate questions from Google Sheets
- `POST /api/questions/get` - Get a random question for a specific zone
- `POST /api/questions/answer` - Answer a question
- `GET /api/questions/count` - Get question statistics
- `GET /api/categories` - Get categories from Google Sheets
- `GET /api/metadata` - Get metadata from Google Sheets

## Zone Type Mapping

The system maps the following zone types from your sheets:

- `science` → science
- `history` → history
- `sports` → sports
- `arts` → arts
- `puzzles` → puzzles
- `general_info` → general_info
- `geography` → geography
- `religion` → religion
- `arabic_language` → arabic_language
- `technology` → technology

## Troubleshooting

### Common Issues

1. **"No data found in questions sheet"**
   - Check that your Google Sheets are shared with the service account email
   - Verify the sheet structure matches the expected format
   - Make sure the service account has read access

2. **"Error fetching questions from Google Sheets"**
   - Verify your service account key is correct
   - Check that Google Sheets API is enabled in your Google Cloud Project
   - Ensure the sheet IDs are correct
   - Make sure the service account email has access to the sheets

3. **"Service account credentials not found"**
   - Make sure `service-account.json` exists in the project root, or
   - Set the `GOOGLE_SERVICE_ACCOUNT_KEY` environment variable

### Testing

You can test the integration locally by:

1. Creating `service-account.json` with your service account key
2. Running `node test-google-sheets.js`
3. Making requests to the API endpoints

## Security Notes

- Keep your service account key secure and don't commit it to version control
- Use Cloudflare Workers secrets for production deployment
- The service account only needs read access to Google Sheets
- Consider using the principle of least privilege for the service account 