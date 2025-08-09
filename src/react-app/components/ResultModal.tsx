import { Share2, RotateCcw, Award } from 'lucide-react';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRestart: () => void;
  playerScore: number;
  botScore: number;
  completedZones: number;
  totalZones: number;
  gameTime?: number;
}

export default function ResultModal({
  isOpen,
  onClose,
  onRestart,
  playerScore,
  botScore,
  completedZones,
  totalZones,
  gameTime,
}: ResultModalProps) {
  if (!isOpen) return null;

  const isWinner = playerScore > botScore || (playerScore === botScore && completedZones === totalZones);
  const gameTimeMinutes = gameTime ? Math.floor(gameTime / 60000) : 0;
  const gameTimeSeconds = gameTime ? Math.floor((gameTime % 60000) / 1000) : 0;

  const getPerformanceLevel = () => {
    const percentage = (playerScore / (totalZones * 100)) * 100;
    if (percentage >= 90) return { text: 'ممتاز', color: 'text-gold-400', emoji: '🌟' };
    if (percentage >= 75) return { text: 'جيد جداً', color: 'text-emerald-400', emoji: '🎯' };
    if (percentage >= 50) return { text: 'جيد', color: 'text-blue-400', emoji: '👍' };
    return { text: 'يحتاج تحسين', color: 'text-academy-300', emoji: '💪' };
  };

  const performance = getPerformanceLevel();

  const shareText = `🧠 لعبت السباق المعرفي وحصلت على ${playerScore} نقطة! 
${isWinner ? '🏆 فزت على الذكاء الاصطناعي!' : '🤖 الذكاء الاصطناعي فاز هذه المرة!'}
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
        {/* Header with result */}
        <div className={`
          text-center p-8 rounded-t-3xl
          ${isWinner 
            ? 'academy-gold-gradient text-academy-900' 
            : 'academy-crimson-gradient text-white'
          }
        `}>
          <div className="text-6xl mb-2 animate-bounce-slow">
            {isWinner ? '🏆' : '🤖'}
          </div>
          <h2 className="text-2xl font-bold mb-2 font-academic">
            {isWinner ? 'مبروك! فزت!' : 'حاول مرة أخرى'}
          </h2>
          <p className="text-lg opacity-90">
            {isWinner 
              ? 'تغلبت على الذكاء الاصطناعي!' 
              : 'الذكاء الاصطناعي فاز هذه المرة'
            }
          </p>
        </div>

        {/* Stats */}
        <div className="p-6 space-y-6">
          {/* Scores */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 academy-card rounded-xl">
              <div className="text-2xl font-bold text-gold-400">{playerScore}</div>
              <div className="text-sm text-academy-200">نقاطك</div>
            </div>
            <div className="text-center p-4 academy-card rounded-xl">
              <div className="text-2xl font-bold text-crimson-400">{botScore}</div>
              <div className="text-sm text-academy-200">نقاط الذكاء الاصطناعي</div>
            </div>
          </div>

          {/* Performance */}
          <div className="text-center p-4 academy-surface rounded-xl border border-academy-600">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Award className={`w-5 h-5 ${performance.color}`} />
              <span className={`font-bold ${performance.color} academy-text-shadow`}>{performance.text}</span>
              <span className="text-lg">{performance.emoji}</span>
            </div>
            <div className="text-sm text-academy-200">
              أنجزت {completedZones} من {totalZones} مناطق
            </div>
            {gameTime && (
              <div className="text-xs text-academy-300 mt-1">
                الوقت: {gameTimeMinutes}:{gameTimeSeconds.toString().padStart(2, '0')}
              </div>
            )}
          </div>

          {/* Achievement badges */}
          <div className="flex justify-center gap-2 flex-wrap">
            {completedZones >= 3 && (
              <span className="px-3 py-1 bg-blue-900/30 text-blue-300 text-xs rounded-full border border-blue-500/50">
                🎯 محقق الأهداف
              </span>
            )}
            {playerScore >= 300 && (
              <span className="px-3 py-1 bg-emerald-900/30 text-emerald-300 text-xs rounded-full border border-emerald-500/50">
                ⭐ جامع النقاط
              </span>
            )}
            {isWinner && (
              <span className="px-3 py-1 bg-gold-900/30 text-gold-300 text-xs rounded-full border border-gold-500/50">
                🏆 منتصر
              </span>
            )}
          </div>

          {/* Action buttons */}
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
