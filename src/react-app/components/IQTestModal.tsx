import { useState, useEffect } from 'react';
import { Question } from '@/shared/types';
import { Brain, Timer, CheckCircle, XCircle } from 'lucide-react';

interface IQTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (score: number, totalQuestions: number) => void;
}

const IQ_QUESTIONS: Question[] = [
  {
    id: 101,
    zone_type: "iq_test",
    question_text: "ما هو العدد المفقود في المتتالية: 2, 6, 12, 20, 30, ?",
    option_a: "40",
    option_b: "42",
    option_c: "44",
    option_d: "46",
    correct_answer: "B",
    difficulty_level: "hard",
    generated_date: "2024-01-01",
    is_used: false
  },
  {
    id: 102,
    zone_type: "iq_test",
    question_text: "إذا كان A=1, B=2, C=3, فما هو مجموع كلمة \"CAT\"؟",
    option_a: "6",
    option_b: "8",
    option_c: "10",
    option_d: "12",
    correct_answer: "A",
    difficulty_level: "medium",
    generated_date: "2024-01-01",
    is_used: false
  },
  {
    id: 103,
    zone_type: "iq_test",
    question_text: "ما هو الشكل التالي في النمط: مربع، دائرة، مثلث، مربع، دائرة، ؟",
    option_a: "مربع",
    option_b: "دائرة",
    option_c: "مثلث",
    option_d: "مستطيل",
    correct_answer: "C",
    difficulty_level: "medium",
    generated_date: "2024-01-01",
    is_used: false
  },
  {
    id: 104,
    zone_type: "iq_test",
    question_text: "إذا كان 3 أشخاص يحتاجون 6 ساعات لبناء جدار، فكم ساعة يحتاج 6 أشخاص؟",
    option_a: "2 ساعة",
    option_b: "3 ساعة",
    option_c: "4 ساعة",
    option_d: "6 ساعة",
    correct_answer: "B",
    difficulty_level: "hard",
    generated_date: "2024-01-01",
    is_used: false
  },
  {
    id: 105,
    zone_type: "iq_test",
    question_text: "ما هو العدد الذي إذا ضربته في نفسه وأضفت إليه 5 يصبح 30؟",
    option_a: "4",
    option_b: "5",
    option_c: "6",
    option_d: "7",
    correct_answer: "B",
    difficulty_level: "medium",
    generated_date: "2024-01-01",
    is_used: false
  }
];

export default function IQTestModal({ isOpen, onClose, onComplete }: IQTestModalProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  const currentQuestion = IQ_QUESTIONS[currentQuestionIndex];
  const totalQuestions = IQ_QUESTIONS.length;

  useEffect(() => {
    if (!isOpen || isAnswered) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleAnswer(null);
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, isAnswered, currentQuestionIndex]);

  useEffect(() => {
    if (isOpen) {
      setSelectedAnswer(null);
      setIsAnswered(false);
      setTimeLeft(30);
    }
  }, [currentQuestionIndex, isOpen]);

  const handleAnswer = (answer: 'A' | 'B' | 'C' | 'D' | null) => {
    if (isAnswered) return;

    setIsAnswered(true);
    setSelectedAnswer(answer);

    const isCorrect = answer === currentQuestion.correct_answer;
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        onComplete(correctAnswers + (isCorrect ? 1 : 0), totalQuestions);
      }
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-academy-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="academy-modal rounded-3xl shadow-2xl max-w-2xl w-full academy-border-glow">
        <div className="academy-gold-gradient text-academy-900 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Brain className="w-6 h-6 text-academy-900" />
              </div>
              <div>
                <h2 className="text-2xl font-bold font-academic">اختبار الذكاء</h2>
                <p className="text-academy-800">السؤال {currentQuestionIndex + 1} من {totalQuestions}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white/30 px-4 py-2 rounded-full border border-white/20">
              <Timer className="w-5 h-5" />
              <span className="font-bold">{timeLeft}s</span>
            </div>
          </div>
          
          <div className="w-full bg-white/30 rounded-full h-2 border border-white/20">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-300 academy-shimmer"
              style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-academy-100 mb-4 leading-relaxed font-academic">
              {currentQuestion.question_text}
            </h3>
          </div>

          <div className="space-y-3 mb-6">
            {(['A', 'B', 'C', 'D'] as const).map((option) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = currentQuestion.correct_answer === option;
              const isWrong = isAnswered && isSelected && !isCorrect;
              
              let bgColor = 'border-academy-600 bg-academy-700/30 hover:bg-academy-700/50';
              if (isAnswered) {
                if (isCorrect) {
                  bgColor = 'border-emerald-500 bg-emerald-900/30 academy-glow';
                } else if (isWrong) {
                  bgColor = 'border-crimson-500 bg-crimson-900/30';
                }
              } else if (isSelected) {
                bgColor = 'border-gold-400 bg-gold-900/20 academy-glow';
              }

              return (
                <button
                  key={option}
                  onClick={() => !isAnswered && handleAnswer(option)}
                  disabled={isAnswered}
                  className={`
                    w-full p-4 text-right rounded-xl border-2 transition-all duration-200
                    ${bgColor}
                    ${isAnswered ? 'cursor-default' : 'cursor-pointer hover:scale-105'}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {isAnswered && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                      {isAnswered && isWrong && <XCircle className="w-5 h-5 text-crimson-400" />}
                      <span className="font-bold text-academy-200">{option}.</span>
                    </div>
                    <span className="text-academy-100">{currentQuestion[`option_${option.toLowerCase()}` as keyof Question]}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className={`text-center p-4 rounded-xl border ${
              selectedAnswer === currentQuestion.correct_answer 
                ? 'border-emerald-500 bg-emerald-900/20 text-emerald-300' 
                : 'border-crimson-500 bg-crimson-900/20 text-crimson-300'
            }`}>
              <div className="font-bold">
                {selectedAnswer === currentQuestion.correct_answer ? 'إجابة صحيحة! 🎉' : 'إجابة خاطئة! ❌'}
              </div>
              {selectedAnswer !== currentQuestion.correct_answer && (
                <div className="text-sm mt-1">
                  الإجابة الصحيحة: {currentQuestion.correct_answer}
                </div>
              )}
            </div>
          )}

          <div className="text-center mt-4">
            <div className="text-lg font-bold text-gold-400 academy-text-shadow">
              النقاط: {correctAnswers} من {currentQuestionIndex + 1}
            </div>
          </div>
        </div>

        <div className="p-6 academy-surface rounded-b-3xl border-t border-academy-600">
          <div className="text-center text-sm text-academy-200">
            {currentQuestionIndex < totalQuestions - 1 ? (
              <p>سيتم الانتقال للسؤال التالي تلقائياً...</p>
            ) : (
              <p>هذا آخر سؤال في الاختبار</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 