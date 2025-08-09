import z from "zod";

// Game Types
export const ZoneType = z.enum(['sports', 'science', 'history', 'arts', 'puzzles', 'geography', 'religion', 'arabic_language', 'technology', 'general_info', 'iq_test']);
export type ZoneType = z.infer<typeof ZoneType>;

export const DifficultyLevel = z.enum(['easy', 'medium', 'hard']);
export type DifficultyLevel = z.infer<typeof DifficultyLevel>;

// Question Schema
export const QuestionSchema = z.object({
  id: z.number(),
  zone_type: ZoneType,
  question_text: z.string(),
  option_a: z.string(),
  option_b: z.string(),
  option_c: z.string(),
  option_d: z.string(),
  correct_answer: z.enum(['A', 'B', 'C', 'D']),
  difficulty_level: DifficultyLevel,
  generated_date: z.string(),
  is_used: z.boolean(),
});

export type Question = z.infer<typeof QuestionSchema>;

// Game Progress Schema
export const GameProgressSchema = z.object({
  unlockedZones: z.array(ZoneType),
  currentScore: z.number(),
  botScore: z.number(),
  completedQuestions: z.array(z.number()),
  gameStartTime: z.number().optional(),
  gameCompleted: z.boolean().default(false),
});

export type GameProgress = z.infer<typeof GameProgressSchema>;

// API Request/Response Types
export const GenerateQuestionsRequestSchema = z.object({
  count: z.number().min(1).max(25),
  zones: z.array(ZoneType).optional(),
});

export type GenerateQuestionsRequest = z.infer<typeof GenerateQuestionsRequestSchema>;

export const GetQuestionRequestSchema = z.object({
  zoneType: ZoneType,
});

export type GetQuestionRequest = z.infer<typeof GetQuestionRequestSchema>;

export const AnswerQuestionRequestSchema = z.object({
  questionId: z.number(),
  selectedAnswer: z.enum(['A', 'B', 'C', 'D']),
});

export type AnswerQuestionRequest = z.infer<typeof AnswerQuestionRequestSchema>;

export const AnswerQuestionResponseSchema = z.object({
  correct: z.boolean(),
  correctAnswer: z.enum(['A', 'B', 'C', 'D']),
  explanation: z.string().optional(),
});

export type AnswerQuestionResponse = z.infer<typeof AnswerQuestionResponseSchema>;
