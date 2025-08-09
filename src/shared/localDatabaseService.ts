import { Question, ZoneType } from './types';

// Import the local database (will be created by the fetch script)
let localDatabase: any = null;

// Load the local database
function loadLocalDatabase() {
  if (localDatabase) return localDatabase;
  
  try {
    // For browser environment, we'll use a hardcoded database
    // In a real app, you'd load this from an API endpoint
    localDatabase = {
      questions: [
        {
          id: 1,
          zone_type: "sports",
          question_text: "من فاز بكأس العالم 2022؟",
          option_a: "البرازيل",
          option_b: "الأرجنتين",
          option_c: "فرنسا",
          option_d: "إسبانيا",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 2,
          zone_type: "science",
          question_text: "ما هي السرعة التقريبية للضوء؟",
          option_a: "300,000 كم/ث",
          option_b: "150,000 كم/ث",
          option_c: "450,000 كم/ث",
          option_d: "200,000 كم/ث",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 3,
          zone_type: "history",
          question_text: "من هو القائد الذي فتح الأندلس؟",
          option_a: "عقبة بن نافع",
          option_b: "طارق بن زياد",
          option_c: "موسى بن نصير",
          option_d: "عمرو بن العاص",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 4,
          zone_type: "arts",
          question_text: "من كتب رواية \"مدن الملح\"؟",
          option_a: "عبد الرحمن منيف",
          option_b: "نجيب محفوظ",
          option_c: "غسان كنفاني",
          option_d: "طه حسين",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 5,
          zone_type: "puzzles",
          question_text: "ما هو العدد الذي إذا ضربته بنفسه وأضفت 5 يصبح 30؟",
          option_a: "5",
          option_b: "6",
          option_c: "4",
          option_d: "7",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 6,
          zone_type: "geography",
          question_text: "أين يقع جبل إفرست؟",
          option_a: "باكستان",
          option_b: "الهند",
          option_c: "نيبال والتبت",
          option_d: "أفغانستان",
          correct_answer: "C",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 7,
          zone_type: "religion",
          question_text: "كم عدد سور القرآن الكريم؟",
          option_a: "113",
          option_b: "114",
          option_c: "115",
          option_d: "116",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 8,
          zone_type: "arabic_language",
          question_text: "كم عدد حروف الهجاء العربية؟",
          option_a: "27",
          option_b: "28",
          option_c: "29",
          option_d: "30",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 9,
          zone_type: "technology",
          question_text: "من هو مؤسس شركة مايكروسوفت؟",
          option_a: "ستيف جوبز",
          option_b: "بيل غيتس",
          option_c: "مارك زوكربيرغ",
          option_d: "ايلون مسك",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 10,
          zone_type: "general_info",
          question_text: "ما هي عاصمة أستراليا؟",
          option_a: "سيدني",
          option_b: "ملبورن",
          option_c: "كانبرا",
          option_d: "بريسبان",
          correct_answer: "C",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        }
      ],
      categories: [
        {
          id: "1",
          name: "الرياضة",
          description: "أسئلة في مجال الرياضة"
        },
        {
          id: "2",
          name: "العلوم",
          description: "أسئلة في مجال العلوم"
        },
        {
          id: "3",
          name: "التاريخ",
          description: "أسئلة في مجال التاريخ"
        },
        {
          id: "4",
          name: "الفنون",
          description: "أسئلة في مجال الفنون"
        },
        {
          id: "5",
          name: "الألغاز",
          description: "أسئلة في مجال الألغاز"
        },
        {
          id: "6",
          name: "الجغرافيا",
          description: "أسئلة في مجال الجغرافيا"
        },
        {
          id: "7",
          name: "الدين",
          description: "أسئلة في مجال الدين"
        },
        {
          id: "8",
          name: "اللغة العربية",
          description: "أسئلة في مجال اللغة العربية"
        },
        {
          id: "9",
          name: "التكنولوجيا",
          description: "أسئلة في مجال التكنولوجيا"
        },
        {
          id: "10",
          name: "معلومات عامة",
          description: "أسئلة في المعلومات العامة"
        }
      ],
      metadata: {
        version: "1.0",
        last_updated: "2024-01-01",
        total_questions: 10,
        total_categories: 10
      },
      lastUpdated: new Date().toISOString(),
      totalQuestions: 10,
      totalCategories: 10
    };
    
    console.log('✅ Local database loaded with hardcoded questions');
    
  } catch (error) {
    console.error('Error loading local database:', error);
    localDatabase = {
      questions: [],
      categories: [],
      metadata: {},
      lastUpdated: new Date().toISOString(),
      totalQuestions: 0,
      totalCategories: 0
    };
  }
  
  return localDatabase;
}

export class LocalDatabaseService {
  private db: any;

  constructor() {
    this.db = loadLocalDatabase();
  }

  async fetchQuestions(): Promise<Question[]> {
    return this.db.questions || [];
  }

  async fetchCategories(): Promise<any[]> {
    return this.db.categories || [];
  }

  async fetchMetadata(): Promise<any> {
    return this.db.metadata || {};
  }

  async getQuestionsByZone(zoneType: ZoneType): Promise<Question[]> {
    const allQuestions = await this.fetchQuestions();
    return allQuestions.filter(q => q.zone_type === zoneType);
  }

  async getRandomQuestionByZone(zoneType: ZoneType): Promise<Question | null> {
    const zoneQuestions = await this.getQuestionsByZone(zoneType);
    if (zoneQuestions.length === 0) {
      return null;
    }
    
    const randomIndex = Math.floor(Math.random() * zoneQuestions.length);
    return zoneQuestions[randomIndex];
  }

  // Method to update the database (called after fetching from sheets)
  updateDatabase(newData: any) {
    this.db = newData;
  }

  // Get database stats
  getStats() {
    return {
      totalQuestions: this.db.totalQuestions || 0,
      totalCategories: this.db.totalCategories || 0,
      lastUpdated: this.db.lastUpdated,
      questionsByZone: this.getQuestionsByZoneStats()
    };
  }

  private getQuestionsByZoneStats() {
    const stats: { [key: string]: number } = {};
    this.db.questions?.forEach((q: Question) => {
      stats[q.zone_type] = (stats[q.zone_type] || 0) + 1;
    });
    return stats;
  }
}

// Create a singleton instance
export const localDatabaseService = new LocalDatabaseService(); 