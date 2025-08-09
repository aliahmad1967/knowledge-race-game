import { Loader2 } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen academy-bg bg-academy-pattern">
      <div className="relative">
        {/* Spinning outer ring */}
        <div className="w-16 h-16 border-4 border-academy-600 border-t-gold-400 rounded-full animate-spin academy-glow-animation"></div>
        
        {/* Inner icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 bg-gradient-to-r from-gold-400 to-amber-500 rounded-full flex items-center justify-center">
            <Loader2 className="w-4 h-4 text-academy-900 animate-pulse" />
          </div>
        </div>
      </div>
      
      <p className="mt-4 text-academy-200 font-medium font-academic">جاري تحميل اللعبة...</p>
    </div>
  );
}
