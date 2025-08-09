import { User, Bot } from 'lucide-react';

interface ProgressBarProps {
  playerScore: number;
  botScore: number;
  playerZones: number;
  botZones: number;
  maxZones: number;
}

export default function ProgressBar({ 
  playerScore, 
  botScore, 
  playerZones, 
  botZones,
  maxZones 
}: ProgressBarProps) {
  const playerProgress = Math.min((playerZones / maxZones) * 100, 100);
  const botProgress = Math.min((botZones / maxZones) * 100, 100);

  return (
    <div className="academy-card rounded-2xl shadow-xl p-6 mb-6 academy-border-glow">
      <h3 className="text-xl font-bold text-gold-400 mb-4 text-center font-academic academy-text-shadow">تقدم السباق</h3>
      
      <div className="space-y-6">
        {/* Player Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-gold-400 to-amber-500 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-academy-900" />
              </div>
              <span className="font-semibold text-academy-100">أنت</span>
            </div>
            <div className="text-sm text-academy-200">
              <span className="font-bold text-gold-400">{playerScore}</span> نقطة |{' '}
              <span className="font-bold text-gold-400">{playerZones}</span>/{maxZones} مناطق
            </div>
          </div>
          
          <div className="w-full bg-academy-700 rounded-full h-4 overflow-hidden border border-academy-600">
            <div 
              className="h-full bg-gradient-to-r from-gold-400 to-amber-500 transition-all duration-500 ease-out rounded-full relative"
              style={{ width: `${playerProgress}%` }}
            >
              {playerProgress > 0 && (
                <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full academy-shimmer"></div>
              )}
            </div>
          </div>
        </div>

        {/* Bot Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-crimson-400 to-red-500 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-academy-100">الذكاء الاصطناعي</span>
            </div>
            <div className="text-sm text-academy-200">
              <span className="font-bold text-crimson-400">{botScore}</span> نقطة |{' '}
              <span className="font-bold text-crimson-400">{botZones}</span>/{maxZones} مناطق
            </div>
          </div>
          
          <div className="w-full bg-academy-700 rounded-full h-4 overflow-hidden border border-academy-600">
            <div 
              className="h-full bg-gradient-to-r from-crimson-400 to-red-500 transition-all duration-500 ease-out rounded-full relative"
              style={{ width: `${botProgress}%` }}
            >
              {botProgress > 0 && (
                <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full academy-shimmer"></div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Race Status */}
      <div className="mt-6 text-center">
        {playerZones === maxZones && botZones === maxZones ? (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold">
            <span>🏁</span>
            <span>انتهى السباق!</span>
          </div>
        ) : playerZones > botZones ? (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gold-400 to-amber-500 text-academy-900 rounded-full font-bold">
            <span>🚀</span>
            <span>أنت في المقدمة!</span>
          </div>
        ) : playerZones < botZones ? (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-crimson-400 to-red-500 text-white rounded-full font-bold">
            <span>⚡</span>
            <span>الذكاء الاصطناعي في المقدمة!</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-academy-600 to-academy-700 text-academy-100 rounded-full font-bold">
            <span>🤝</span>
            <span>متعادلان!</span>
          </div>
        )}
      </div>
    </div>
  );
}
