import React from 'react';
import { Quote } from '../types';
import { Sparkles } from 'lucide-react';

interface Props {
  progress: number;
  maxProgress: number;
  quote: Quote | null;
}

export const ProgressBar: React.FC<Props> = ({ progress, maxProgress, quote }) => {
  const percentage = Math.min((progress / maxProgress) * 100, 100);

  return (
    <div className="fixed bottom-0 left-0 w-full z-50">
        {/* Glassmorphism Panel */}
        <div className="mx-auto max-w-4xl bg-white/10 backdrop-blur-xl border-t border-white/20 shadow-[0_-8px_32px_rgba(0,0,0,0.2)]">
            <div className="max-w-3xl mx-auto px-6 py-4">
                
                {/* Quote Section */}
                {quote && (
                    <div className="mb-4 flex items-start gap-3 animate-fade-in text-white/90">
                        <Sparkles size={16} className="text-yellow-300 shrink-0 mt-1" />
                        <div>
                            <p className="text-sm font-medium italic">"{quote.text}"</p>
                            <p className="text-xs text-white/60 mt-1">— {quote.author}</p>
                        </div>
                    </div>
                )}

                {/* Progress Section */}
                <div className="flex items-center justify-between mb-2 text-white">
                    <span className="text-sm font-bold tracking-wide">ПРОГРЕСС ДНЯ</span>
                    <span className="text-sm font-bold bg-white/20 px-2 py-0.5 rounded-md">
                        {progress} / {maxProgress}
                    </span>
                </div>
                
                {/* Bar */}
                <div className="h-3 w-full bg-black/30 rounded-full overflow-hidden relative shadow-inner">
                    <div 
                        className="h-full bg-gradient-to-r from-blue-400 to-purple-300 transition-all duration-700 ease-out relative"
                        style={{ width: `${percentage}%` }}
                    >
                         <div className="absolute top-0 right-0 bottom-0 w-full bg-gradient-to-b from-white/30 to-transparent" />
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};