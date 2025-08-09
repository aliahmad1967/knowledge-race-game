import { ZoneType } from '@/shared/types';
import { Brain, History, Trophy, Palette, Puzzle, Lock, Key, Globe, MapPin, Book, Languages, Laptop, Zap } from 'lucide-react';

interface GameMapProps {
  unlockedZones: ZoneType[];
  onZoneClick: (zone: ZoneType) => void;
}

const ZONE_CONFIG = {
  science: {
    name: 'العلوم',
    icon: Brain,
    color: 'from-blue-400 to-blue-600',
    academyColor: 'from-cyan-400 to-blue-600',
    position: { top: '15%', right: '20%' }
  },
  history: {
    name: 'التاريخ',
    icon: History,
    color: 'from-amber-400 to-amber-600',
    academyColor: 'from-amber-400 to-orange-600',
    position: { top: '15%', right: '50%' }
  },
  sports: {
    name: 'الرياضة',
    icon: Trophy,
    color: 'from-green-400 to-green-600',
    academyColor: 'from-emerald-400 to-green-600',
    position: { top: '15%', right: '80%' }
  },
  arts: {
    name: 'الفنون',
    icon: Palette,
    color: 'from-purple-400 to-purple-600',
    academyColor: 'from-purple-400 to-pink-600',
    position: { top: '40%', right: '15%' }
  },
  puzzles: {
    name: 'الألغاز',
    icon: Puzzle,
    color: 'from-red-400 to-red-600',
    academyColor: 'from-red-400 to-crimson-600',
    position: { top: '40%', right: '45%' }
  },
  general_info: {
    name: 'معلومات عامة',
    icon: Globe,
    color: 'from-cyan-400 to-cyan-600',
    academyColor: 'from-sky-400 to-cyan-600',
    position: { top: '40%', right: '75%' }
  },
  geography: {
    name: 'جغرافيا',
    icon: MapPin,
    color: 'from-emerald-400 to-emerald-600',
    academyColor: 'from-teal-400 to-emerald-600',
    position: { top: '65%', right: '25%' }
  },
  religion: {
    name: 'دين',
    icon: Book,
    color: 'from-orange-400 to-orange-600',
    academyColor: 'from-yellow-400 to-orange-600',
    position: { top: '65%', right: '50%' }
  },
  arabic_language: {
    name: 'لغة عربية',
    icon: Languages,
    color: 'from-pink-400 to-pink-600',
    academyColor: 'from-rose-400 to-pink-600',
    position: { top: '65%', right: '75%' }
  },
  technology: {
    name: 'تكنولوجيا',
    icon: Laptop,
    color: 'from-indigo-400 to-indigo-600',
    academyColor: 'from-indigo-400 to-purple-600',
    position: { top: '85%', right: '45%' }
  },
  iq_test: {
    name: 'اختبار الذكاء',
    icon: Zap,
    color: 'from-purple-500 to-pink-600',
    academyColor: 'from-gold-400 to-crimson-500',
    position: { top: '85%', right: '75%' }
  }
} as const;

export default function GameMap({ unlockedZones, onZoneClick }: GameMapProps) {
  return (
    <div className="relative w-full h-[600px] academy-surface rounded-2xl overflow-hidden shadow-2xl academy-border-glow">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-400/5 to-transparent"></div>
      
      {/* Floating particles */}
      <div className="absolute top-8 right-[10%] w-16 h-10 bg-gold-400/20 rounded-full animate-pulse-slow"></div>
      <div className="absolute top-12 right-[80%] w-12 h-8 bg-crimson-400/20 rounded-full animate-pulse-slow" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-4 right-[50%] w-20 h-12 bg-gold-300/15 rounded-full animate-pulse-slow" style={{animationDelay: '2s'}}></div>

      {/* Path lines connecting zones */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 600">
        <defs>
          <linearGradient id="academyPathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.4"/>
            <stop offset="50%" stopColor="#dc2626" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.4"/>
          </linearGradient>
        </defs>
        
        {/* Connecting paths between zones */}
        <path 
          d="M 80 90 Q 120 120 200 90 Q 280 110 320 90 Q 340 160 60 240 Q 120 260 180 240 Q 240 250 300 240 Q 320 310 100 390 Q 160 400 200 390 Q 240 380 300 390 Q 280 450 180 510" 
          stroke="url(#academyPathGradient)" 
          strokeWidth="4" 
          fill="none" 
          strokeDasharray="8 4"
          className="animate-pulse-slow"
        />
      </svg>

      {/* Zone buttons */}
      {Object.entries(ZONE_CONFIG).map(([zoneKey, config]) => {
        const zone = zoneKey as ZoneType;
        const isUnlocked = unlockedZones.includes(zone);
        const IconComponent = config.icon;
        
        return (
          <button
            key={zone}
            onClick={() => onZoneClick(zone)}
            disabled={!isUnlocked}
            className={`
              absolute transform -translate-x-1/2 -translate-y-1/2 
              w-20 h-20 rounded-full shadow-lg transition-all duration-300
              ${isUnlocked 
                ? `bg-gradient-to-br ${config.academyColor} hover:scale-110 hover:shadow-xl active:scale-95 academy-glow-animation` 
                : 'bg-academy-600 cursor-not-allowed opacity-40 border border-academy-500'
              }
              flex items-center justify-center text-white
              ${isUnlocked ? 'animate-bounce-slow' : ''}
            `}
            style={{
              top: config.position.top,
              right: config.position.right,
            }}
          >
            {isUnlocked ? (
              <IconComponent className="w-8 h-8" />
            ) : (
              <Lock className="w-6 h-6 text-academy-300" />
            )}
            
            {/* Zone name label */}
            <div className={`
              absolute -bottom-8 left-1/2 transform -translate-x-1/2
              px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap
              ${isUnlocked ? 'academy-card text-academy-100' : 'bg-academy-700 text-academy-300'}
            `}>
              {config.name}
            </div>

            {/* Golden key indicator for completed zones */}
            {isUnlocked && (
              <div className="absolute -top-2 -right-2 w-6 h-6 academy-gold-gradient rounded-full flex items-center justify-center animate-pulse">
                <Key className="w-3 h-3 text-academy-900" />
              </div>
            )}
          </button>
        );
      })}

      {/* Start zone indicator */}
      <div className="absolute bottom-4 right-1/2 transform translate-x-1/2">
        <div className="academy-card backdrop-blur-sm rounded-full px-4 py-2 shadow-lg academy-border-glow">
          <span className="text-sm font-semibold text-gold-400">🏁 نقطة البداية</span>
        </div>
      </div>
    </div>
  );
}
