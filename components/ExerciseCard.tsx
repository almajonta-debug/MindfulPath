import React, { useState } from 'react';
import { ExerciseData, ExerciseType } from '../types';
import { ChevronDown, ChevronUp, CheckCircle, Plus } from 'lucide-react';

interface Props {
  data: ExerciseData;
  onComplete: () => void;
  savedValues: Record<string, string>;
  onSaveInput: (key: string, value: string) => void;
}

export const ExerciseCard: React.FC<Props> = ({ data, onComplete, savedValues, onSaveInput }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  const handleComplete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onComplete();
    setJustCompleted(true);
    setTimeout(() => setJustCompleted(false), 2000);
  };

  const isCBT = data.type === ExerciseType.CBT;

  return (
    <div 
      className={`
        relative overflow-hidden rounded-2xl border border-white/20 
        bg-white/10 backdrop-blur-md shadow-lg transition-all duration-300
        hover:shadow-xl hover:bg-white/15 group
        ${isExpanded ? 'scale-[1.01]' : 'hover:scale-[1.01]'}
      `}
    >
      {/* Type Badge */}
      <div className={`
        absolute top-0 right-0 px-3 py-1 text-xs font-bold tracking-wider text-white rounded-bl-xl
        ${isCBT ? 'bg-blue-500/50' : 'bg-purple-500/50'}
      `}>
        {data.type}
      </div>

      {/* Header (Clickable) */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-5 cursor-pointer flex items-center justify-between"
      >
        <div className="flex-1 pr-4">
          <h3 className="text-xl font-semibold text-white mb-1 drop-shadow-sm">
            {data.title}
          </h3>
          <p className="text-blue-100/80 text-sm leading-relaxed">
            {data.description}
          </p>
        </div>
        <div className="text-white/70">
          {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </div>
      </div>

      {/* Expandable Content */}
      <div className={`
        transition-all duration-500 ease-in-out overflow-hidden
        ${isExpanded ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}
      `}>
        <div className="p-5 pt-0 space-y-4">
          <div className="h-px w-full bg-white/20 mb-4" />
          
          {data.inputs.map((input) => (
            <div key={input.key} className="space-y-1">
              <label className="text-xs font-medium uppercase tracking-wider text-blue-100/70 ml-1">
                {input.label}
              </label>
              <textarea
                rows={input.rows || 2}
                placeholder={input.placeholder}
                value={savedValues[input.key] || ''}
                onChange={(e) => onSaveInput(input.key, e.target.value)}
                className="
                  w-full rounded-xl bg-black/20 border border-white/10 p-3 text-white placeholder-white/30
                  focus:outline-none focus:ring-2 focus:ring-white/30 focus:bg-black/30 transition-all
                  resize-none text-sm
                "
              />
            </div>
          ))}

          {/* Action Button */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={handleComplete}
              disabled={justCompleted}
              className={`
                flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all duration-300
                shadow-[4px_4px_10px_0px_rgba(0,0,0,0.25),-4px_-4px_10px_0px_rgba(255,255,255,0.1)]
                ${justCompleted 
                  ? 'bg-green-500/80 text-white translate-y-1 shadow-none' 
                  : 'bg-white/20 text-white hover:bg-white/30 hover:-translate-y-0.5 active:translate-y-0'
                }
              `}
            >
              {justCompleted ? (
                <>
                  <CheckCircle size={18} />
                  <span>Отлично!</span>
                </>
              ) : (
                <>
                  <Plus size={18} />
                  <span>Выполнить (+1)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};