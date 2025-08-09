import { Hono } from "hono";
import { cors } from 'hono/cors';
import { zValidator } from "@hono/zod-validator";
import { 
  GenerateQuestionsRequestSchema, 
  GetQuestionRequestSchema, 
  AnswerQuestionRequestSchema
} from "@/shared/types";
import { localDatabaseService } from "../shared/localDatabaseService";
import { Env } from "./types";

const app = new Hono<{ Bindings: Env }>();

// Enable CORS for all routes
app.use('/*', cors());

// Cache for questions to avoid repeated API calls
let questionsCache: any[] = [];
let cacheTimestamp = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Function to get questions with caching
async function getQuestionsWithCache(): Promise<any[]> {
  const now = Date.now();
  if (now - cacheTimestamp < CACHE_DURATION && questionsCache.length > 0) {
    return questionsCache;
  }

  try {
    questionsCache = await localDatabaseService.fetchQuestions();
    cacheTimestamp = now;
    return questionsCache;
  } catch (error) {
    console.error('Error fetching questions from local database:', error);
    // Return empty array if local database fails
    return [];
  }
}

// Generate and store daily questions from local database
app.post('/api/questions/generate', 
  zValidator('json', GenerateQuestionsRequestSchema),
  async (c) => {
    try {
      const env = c.env;
      
      // Fetch questions from local database
      const questions = await getQuestionsWithCache();
      
      if (questions.length === 0) {
        return c.json({ 
          error: 'لا يمكن الوصول إلى قاعدة البيانات',
          details: 'فشل في جلب الأسئلة من قاعدة البيانات المحلية'
        }, 500);
      }

      // Store questions in local database for tracking usage
      const today = new Date().toISOString().split('T')[0];
      
      for (const question of questions) {
        try {
          await env.DB.prepare(`
            INSERT OR REPLACE INTO daily_questions (
              id, zone_type, question_text, option_a, option_b, option_c, option_d, 
              correct_answer, difficulty_level, generated_date, is_used
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).bind(
            question.id,
            question.zone_type,
            question.question_text,
            question.option_a,
            question.option_b,
            question.option_c,
            question.option_d,
            question.correct_answer,
            question.difficulty_level,
            today,
            question.is_used || false
          ).run();
        } catch (error) {
          console.error('Error storing question:', error);
        }
      }

      return c.json({ 
        success: true, 
        generated: questions.length,
        message: 'تم تحضير الأسئلة بنجاح من قاعدة البيانات المحلية' 
      });

    } catch (error) {
      return c.json({ 
        error: 'فشل في تحضير الأسئلة', 
        details: error instanceof Error ? error.message : 'Unknown error'
      }, 500);
    }
  }
);

// Get a question for specific zone
app.post('/api/questions/get',
  zValidator('json', GetQuestionRequestSchema),
  async (c) => {
    try {
      const { zoneType } = c.req.valid('json');
      const env = c.env;
      
      // First, try to get from local database (for tracking usage)
      let result = await env.DB.prepare(`
        SELECT * FROM daily_questions 
        WHERE zone_type = ? AND is_used = 0 
        ORDER BY RANDOM() 
        LIMIT 1
      `).bind(zoneType).first();
      
      if (!result) {
        // If no unused questions in local DB, get from local database
        const questions = await getQuestionsWithCache();
        const zoneQuestions = questions.filter(q => q.zone_type === zoneType);
        
        if (zoneQuestions.length === 0) {
          return c.json({ error: 'لا توجد أسئلة متاحة لهذه المنطقة' }, 404);
        }
        
        // Pick a random question
        const randomIndex = Math.floor(Math.random() * zoneQuestions.length);
        result = zoneQuestions[randomIndex];
        
        // Store in local DB for tracking
        try {
          await env.DB.prepare(`
            INSERT OR REPLACE INTO daily_questions (
              id, zone_type, question_text, option_a, option_b, option_c, option_d, 
              correct_answer, difficulty_level, generated_date, is_used
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).bind(
            result.id,
            result.zone_type,
            result.question_text,
            result.option_a,
            result.option_b,
            result.option_c,
            result.option_d,
            result.correct_answer,
            result.difficulty_level,
            new Date().toISOString().split('T')[0],
            false
          ).run();
        } catch (error) {
          console.error('Error storing question in local DB:', error);
        }
      }
      
      return c.json(result);
      
    } catch (error) {
      return c.json({ error: 'فشل في جلب السؤال' }, 500);
    }
  }
);

// Answer a question
app.post('/api/questions/answer',
  zValidator('json', AnswerQuestionRequestSchema),
  async (c) => {
    try {
      const { questionId, selectedAnswer } = c.req.valid('json');
      const env = c.env;
      
      // Get the question from local database
      const question = await env.DB.prepare(`
        SELECT * FROM daily_questions WHERE id = ?
      `).bind(questionId).first();
      
      if (!question) {
        return c.json({ error: 'السؤال غير موجود' }, 404);
      }
      
      const isCorrect = selectedAnswer === question.correct_answer;
      
      // Mark question as used
      await env.DB.prepare(`
        UPDATE daily_questions SET is_used = 1, updated_at = CURRENT_TIMESTAMP 
        WHERE id = ?
      `).bind(questionId).run();
      
      return c.json({
        correct: isCorrect,
        correctAnswer: question.correct_answer,
        explanation: isCorrect ? 'إجابة صحيحة! أحسنت' : `الإجابة الصحيحة هي: ${question.correct_answer}`
      });
      
    } catch (error) {
      return c.json({ error: 'فشل في معالجة الإجابة' }, 500);
    }
  }
);

// Get today's questions count
app.get('/api/questions/count', async (c) => {
  try {
    const env = c.env;
    
    const result = await env.DB.prepare(`
      SELECT zone_type, COUNT(*) as count, SUM(is_used) as used
      FROM daily_questions 
      GROUP BY zone_type
    `).all();
    
    return c.json(result.results || []);
    
  } catch (error) {
    return c.json({ error: 'فشل في جلب إحصائيات الأسئلة' }, 500);
  }
});

// New endpoint to get categories from local database
app.get('/api/categories', async (c) => {
  try {
    const categories = await localDatabaseService.fetchCategories();
    return c.json(categories);
  } catch (error) {
    return c.json({ error: 'فشل في جلب الفئات' }, 500);
  }
});

// New endpoint to get metadata from local database
app.get('/api/metadata', async (c) => {
  try {
    const metadata = await localDatabaseService.fetchMetadata();
    return c.json(metadata);
  } catch (error) {
    return c.json({ error: 'فشل في جلب البيانات الوصفية' }, 500);
  }
});

// New endpoint to get database stats
app.get('/api/database/stats', async (c) => {
  try {
    const stats = localDatabaseService.getStats();
    return c.json(stats);
  } catch (error) {
    return c.json({ error: 'فشل في جلب إحصائيات قاعدة البيانات' }, 500);
  }
});

export default app;
