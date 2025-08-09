import { useState } from 'react';
import { Question } from '@/shared/types';
import { X, Clock, Brain } from 'lucide-react';

interface QuestionModalProps {
  question: Question;
  isOpen: boolean;
  onClose: () => void;
  onAnswer: (answer: 'A' | 'B' | 'C' | 'D') => void;
  isLoading?: boolean;
}

export default function QuestionModal({ question, isOpen, onClose, onAnswer, isLoading }: QuestionModalProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [timeLeft] = useState(30);

  if (!isOpen) return null;

  const options = [
    { key: 'A' as const, text: question.option_a },
    { key: 'B' as const, text: question.option_b },
    { key: 'C' as const, text: question.option_c },
    { key: 'D' as const, text: question.option_d },
  ];

  const handleAnswerSelect = (answer: 'A' | 'B' | 'C' | 'D') => {
    if (isLoading || selectedAnswer) return;
    setSelectedAnswer(answer);
    onAnswer(answer);
  };

  const getDifficultyColor = () => {
    switch (question.difficulty_level) {
      case 'easy': return 'text-emerald-400 bg-emerald-900/30 border-emerald-500/50';
      case 'medium': return 'text-gold-400 bg-gold-900/30 border-gold-500/50';
      case 'hard': return 'text-crimson-400 bg-crimson-900/30 border-crimson-500/50';
      default: return 'text-academy-300 bg-academy-700/30 border-academy-500/50';
    }
  };

  const getDifficultyText = () => {
    switch (question.difficulty_level) {
      case 'easy': return 'سهل';
      case 'medium': return 'متوسط';
      case 'hard': return 'صعب';
      default: return 'غير محدد';
    }
  };

  return (
    <div className="fixed inset-0 bg-academy-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="academy-modal rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto academy-scrollbar">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-academy-600">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-xl font-bold text-academy-100 font-academic">سؤال المعرفة</h2>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor()}`}>
              {getDifficultyText()}
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Timer */}
            <div className="flex items-center gap-2 text-gold-400 bg-gold-900/20 px-3 py-1 rounded-lg border border-gold-500/30">
              <Clock className="w-4 h-4" />
              <span className="font-mono font-bold">00:{timeLeft.toString().padStart(2, '0')}</span>
            </div>
            
            <button
              onClick={onClose}
              className="p-2 hover:bg-academy-600 rounded-full transition-colors text-academy-300 hover:text-academy-100"
              disabled={isLoading}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Question */}
        <div className="p-6">
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-academy-100 leading-relaxed font-academic">
              {question.question_text}
            </h3>
          </div>

          {/* Answer Options */}
          <div className="space-y-3">
            {options.map((option) => (
              <button
                key={option.key}
                onClick={() => handleAnswerSelect(option.key)}
                disabled={isLoading || selectedAnswer !== null}
                className={`
                  w-full p-4 text-right rounded-xl border-2 transition-all duration-200
                  ${selectedAnswer === option.key
                    ? 'border-gold-500 bg-gold-900/20 shadow-md academy-glow'
                    : selectedAnswer && selectedAnswer !== option.key
                    ? 'border-academy-600 bg-academy-700/50 opacity-60'
                    : 'border-academy-600 bg-academy-700/30 hover:border-gold-400 hover:bg-gold-900/10 hover:shadow-sm'
                  }
                  ${isLoading || selectedAnswer ? 'cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <div className="flex items-center justify-between">
                  <span className="text-academy-100 font-medium">{option.text}</span>
                  <div className={`
                    w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold
                    ${selectedAnswer === option.key
                      ? 'border-gold-500 bg-gold-500 text-academy-900'
                      : 'border-academy-500 bg-academy-600 text-academy-200'
                    }
                  `}>
                    {option.key}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Loading indicator */}
          {isLoading && (
            <div className="mt-6 flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-400"></div>
              <span className="mr-3 text-academy-200">جاري معالجة الإجابة...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
