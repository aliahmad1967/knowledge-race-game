import { Brain, Trophy, Share2, RotateCcw } from 'lucide-react';

interface IQTestResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRestart: () => void;
  score: number;
  totalQuestions: number;
  gameScore: number;
  botScore: number;
}

export default function IQTestResultModal({
  isOpen,
  onClose,
  onRestart,
  score,
  totalQuestions,
  gameScore,
  botScore
}: IQTestResultModalProps) {
  if (!isOpen) return null;

  const percentage = (score / totalQuestions) * 100;
  
  const getIQLevel = () => {
    if (percentage >= 90) return { level: "عبقري", color: "text-purple-400", emoji: "🧠", bgColor: "bg-purple-900/30 border-purple-500/50" };
    if (percentage >= 80) return { level: "متفوق", color: "text-blue-400", emoji: "⭐", bgColor: "bg-blue-900/30 border-blue-500/50" };
    if (percentage >= 70) return { level: "جيد جداً", color: "text-emerald-400", emoji: "🎯", bgColor: "bg-emerald-900/30 border-emerald-500/50" };
    if (percentage >= 60) return { level: "جيد", color: "text-gold-400", emoji: "👍", bgColor: "bg-gold-900/30 border-gold-500/50" };
    if (percentage >= 50) return { level: "متوسط", color: "text-orange-400", emoji: "🤔", bgColor: "bg-orange-900/30 border-orange-500/50" };
    return { level: "يحتاج تحسين", color: "text-crimson-400", emoji: "💪", bgColor: "bg-crimson-900/30 border-crimson-500/50" };
  };

  const iqLevel = getIQLevel();

  const shareText = `🧠 أكملت اختبار الذكاء وحصلت على ${score}/${totalQuestions} (${percentage.toFixed(0)}%)
${iqLevel.emoji} مستوى الذكاء: ${iqLevel.level}
🎮 نقاط اللعبة: ${gameScore}
تحداني في اللعب!`;

  const shareOnWhatsApp = () => {
    const encodedText = encodeURIComponent(shareText);
    window.open(`https://wa.me/?text=${encodedText}`, '_blank');
  };

  const shareOnTwitter = () => {
    const encodedText = encodeURIComponent(shareText);
    window.open(`https://twitter.com/intent/tweet?text=${encodedText}`, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-academy-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="academy-modal rounded-3xl shadow-2xl max-w-md w-full academy-border-glow">
        {/* Header */}
        <div className="academy-gold-gradient text-academy-900 p-8 rounded-t-3xl text-center">
          <div className="text-6xl mb-4 animate-bounce-slow">{iqLevel.emoji}</div>
          <h2 className="text-3xl font-bold mb-2 font-academic">نتيجة اختبار الذكاء</h2>
          <p className="text-academy-800">أحسنت! لقد أكملت الاختبار</p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* IQ Score */}
          <div className={`text-center p-6 rounded-2xl border ${iqLevel.bgColor}`}>
            <div className="text-4xl font-bold mb-2">{iqLevel.emoji}</div>
            <div className={`text-2xl font-bold ${iqLevel.color} mb-2 academy-text-shadow`}>
              {iqLevel.level}
            </div>
            <div className="text-3xl font-bold text-academy-100 mb-2">
              {score}/{totalQuestions}
            </div>
            <div className="text-lg text-academy-200">
              {percentage.toFixed(0)}% دقة
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-academy-200">
              <span>التقدم</span>
              <span>{percentage.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-academy-700 rounded-full h-3 border border-academy-600">
              <div 
                className={`h-3 rounded-full transition-all duration-500 academy-shimmer ${
                  percentage >= 90 ? 'bg-purple-500' :
                  percentage >= 80 ? 'bg-blue-500' :
                  percentage >= 70 ? 'bg-emerald-500' :
                  percentage >= 60 ? 'bg-gold-500' :
                  percentage >= 50 ? 'bg-orange-500' : 'bg-crimson-500'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          {/* Game Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 academy-card rounded-xl">
              <div className="text-2xl font-bold text-gold-400">{gameScore}</div>
              <div className="text-sm text-academy-200">نقاط اللعبة</div>
            </div>
            <div className="text-center p-4 academy-card rounded-xl">
              <div className="text-2xl font-bold text-crimson-400">{botScore}</div>
              <div className="text-sm text-academy-200">نقاط الذكاء الاصطناعي</div>
            </div>
          </div>

          {/* Achievement Badges */}
          <div className="flex justify-center gap-2 flex-wrap">
            {percentage >= 90 && (
              <span className="px-3 py-1 bg-purple-900/30 text-purple-300 text-xs rounded-full border border-purple-500/50">
                🧠 عبقري
              </span>
            )}
            {percentage >= 80 && (
              <span className="px-3 py-1 bg-blue-900/30 text-blue-300 text-xs rounded-full border border-blue-500/50">
                ⭐ متفوق
              </span>
            )}
            {score === totalQuestions && (
              <span className="px-3 py-1 bg-emerald-900/30 text-emerald-300 text-xs rounded-full border border-emerald-500/50">
                🎯 مثالي
              </span>
            )}
            {gameScore > botScore && (
              <span className="px-3 py-1 bg-gold-900/30 text-gold-300 text-xs rounded-full border border-gold-500/50">
                🏆 منتصر
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {/* Share buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={shareOnWhatsApp}
                className="academy-button flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-colors"
              >
                <Share2 className="w-4 h-4" />
                واتساب
              </button>
              <button
                onClick={shareOnTwitter}
                className="academy-button flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors"
              >
                <Share2 className="w-4 h-4" />
                تويتر
              </button>
            </div>

            {/* Game actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={onRestart}
                className="academy-button-gold flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                لعب مرة أخرى
              </button>
              <button
                onClick={onClose}
                className="academy-button flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-colors"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 