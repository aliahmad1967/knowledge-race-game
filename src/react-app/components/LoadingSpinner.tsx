import { Brain } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinner({ message = 'جاري التحميل...' }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] p-8">
      <div className="relative">
        {/* Spinning outer ring */}
        <div className="w-16 h-16 border-4 border-academy-600 border-t-gold-400 rounded-full animate-spin academy-glow-animation"></div>
        
        {/* Inner brain icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 bg-gradient-to-r from-gold-400 to-amber-500 rounded-full flex items-center justify-center">
            <Brain className="w-4 h-4 text-academy-900 animate-pulse" />
          </div>
        </div>
      </div>
      
      <p className="mt-4 text-academy-200 font-medium font-academic">{message}</p>
      
      {/* Loading dots */}
      <div className="flex gap-1 mt-2">
        <div className="w-2 h-2 bg-gold-400 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
        <div className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
      </div>
    </div>
  );
}
