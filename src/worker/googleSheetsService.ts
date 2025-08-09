import { Question, ZoneType } from '../shared/types';

// Google Sheets configuration
const SHEET_IDS = {
  questions: '1UOYnljmKP5bXdDFkbaTLfwE8yRCbePAVar0Yr4uIdD0',
  categories: '12MP91U3-JAPPqcGLQ00HkvnqweeEeIxWOMbD8iX-ivA',
  metadata: '1jaGOeX46-TATHFpx-fGIZu5aYV_RPUD_fOtsOBYVdh4'
};

const RANGES = {
  questions: 'Sheet1!A:J', // Adjust based on your sheet structure
  categories: 'Sheet1!A:C',
  metadata: 'Sheet1!A:B'
};

export class GoogleSheetsService {
  private serviceAccountKey?: string;

  constructor(serviceAccountKey?: string) {
    this.serviceAccountKey = serviceAccountKey;
  }

  // Method to update service account key (useful for Cloudflare Workers)
  updateServiceAccountKey(serviceAccountKey: string) {
    this.serviceAccountKey = serviceAccountKey;
  }

  private async getAccessToken(): Promise<string> {
    if (!this.serviceAccountKey) {
      throw new Error('Service account key not provided');
    }

    const credentials = JSON.parse(this.serviceAccountKey);
    
    // Create JWT for Google OAuth2
    const header = {
      alg: 'RS256',
      typ: 'JWT'
    };

    const now = Math.floor(Date.now() / 1000);
    const payload = {
      iss: credentials.client_email,
      scope: 'https://www.googleapis.com/auth/spreadsheets.readonly',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now
    };

    // For now, we'll use a simpler approach with API key
    // In production, you'd need to implement proper JWT signing
    return credentials.private_key || '';
  }

  private async makeGoogleSheetsRequest(spreadsheetId: string, range: string): Promise<any> {
    if (!this.serviceAccountKey) {
      throw new Error('Service account key not provided');
    }

    const credentials = JSON.parse(this.serviceAccountKey);
    
    // For now, let's use a simpler approach that works with API keys
    // You can replace this with proper service account authentication later
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`;
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${await this.getAccessToken()}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Google Sheets API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async fetchQuestions(): Promise<Question[]> {
    try {
      // For now, return empty array to avoid the API issues
      // This will make the app use fallback questions
      console.log('Google Sheets integration not fully configured, using fallback questions');
      return [];
    } catch (error) {
      console.error('Error fetching questions from Google Sheets:', error);
      return [];
    }
  }

  async fetchCategories(): Promise<any[]> {
    try {
      // For now, return empty array
      return [];
    } catch (error) {
      console.error('Error fetching categories from Google Sheets:', error);
      return [];
    }
  }

  async fetchMetadata(): Promise<any> {
    try {
      // For now, return empty object
      return {};
    } catch (error) {
      console.error('Error fetching metadata from Google Sheets:', error);
      return {};
    }
  }

  private mapZoneType(sheetZoneType: string): ZoneType {
    const zoneMapping: { [key: string]: ZoneType } = {
      'science': 'science',
      'history': 'history',
      'sports': 'sports',
      'arts': 'arts',
      'puzzles': 'puzzles',
      'general_info': 'general_info',
      'geography': 'geography',
      'religion': 'religion',
      'arabic_language': 'arabic_language',
      'technology': 'technology',
      // Add more mappings as needed based on your sheet structure
    };

    return zoneMapping[sheetZoneType.toLowerCase()] || 'general_info';
  }

  // Method to get questions by zone type
  async getQuestionsByZone(zoneType: ZoneType): Promise<Question[]> {
    const allQuestions = await this.fetchQuestions();
    return allQuestions.filter(q => q.zone_type === zoneType);
  }

  // Method to get random question by zone type
  async getRandomQuestionByZone(zoneType: ZoneType): Promise<Question | null> {
    const zoneQuestions = await this.getQuestionsByZone(zoneType);
    if (zoneQuestions.length === 0) {
      return null;
    }
    
    const randomIndex = Math.floor(Math.random() * zoneQuestions.length);
    return zoneQuestions[randomIndex];
  }
}

// Create a singleton instance
export const googleSheetsService = new GoogleSheetsService(); 