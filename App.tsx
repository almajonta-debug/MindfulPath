import React, { useState, useEffect } from 'react';
import { Leaf, Brain } from 'lucide-react';
import { EXERCISES } from './constants';
import { ExerciseCard } from './components/ExerciseCard';
import { ProgressBar } from './components/ProgressBar';
import { getDailyQuote } from './services/geminiService';
import { Quote, SavedProgress } from './types';

function App() {
  // State
  const [progress, setProgress] = useState(0);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  
  const MAX_PROGRESS = 10;
  const STORAGE_KEY = 'mindfulpath_data';

  // Load Data on Mount
  useEffect(() => {
    // 1. Load LocalStorage
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed: SavedProgress = JSON.parse(savedData);
        const lastDate = new Date(parsed.lastUpdated).toDateString();
        const today = new Date().toDateString();

        if (lastDate === today) {
            setProgress(parsed.count);
        } else {
            // New day, reset progress but keep notes? 
            // For simplicity, let's keep progress 0 but keep notes.
            setProgress(0);
        }
        setUserInputs(parsed.notes || {});
      } catch (e) {
        console.error("Error parsing saved data", e);
      }
    }

    // 2. Fetch Quote
    const fetchQuote = async () => {
        const dailyQuote = await getDailyQuote();
        setQuote(dailyQuote);
    };
    fetchQuote();
  }, []);

  // Save Data on Change
  useEffect(() => {
    const dataToSave: SavedProgress = {
        count: progress,
        lastUpdated: new Date().toISOString(),
        notes: userInputs
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  }, [progress, userInputs]);

  // Handlers
  const handleComplete = () => {
    if (progress < MAX_PROGRESS) {
        setProgress(p => p + 1);
        if (progress + 1 === MAX_PROGRESS) {
            alert("Поздравляем! Вы достигли ежедневной цели осознанности. 🌿");
        }
    }
  };

  const handleInputSave = (exerciseId: string, key: string, value: string) => {
    const uniqueKey = `${exerciseId}_${key}`;
    setUserInputs(prev => ({ ...prev, [uniqueKey]: value }));
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#667eea] to-[#764ba2] pb-40">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[100px]" />
      </div>

      {/* Main Container */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        
        {/* Header */}
        <header className="text-center mb-12 animate-fade-in-down">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-4 shadow-lg">
            <Leaf className="text-green-300 mr-2" size={24} />
            <Brain className="text-blue-300 ml-1" size={24} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight drop-shadow-md">
            Терапия Тревоги
          </h1>
          <p className="text-lg text-blue-100/90 font-light max-w-xl mx-auto">
            Ежедневные практики КПТ и ACT для управления фоновой тревогой и обретения ясности.
          </p>
        </header>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {EXERCISES.map((exercise) => (
                <div key={exercise.id} className="flex flex-col">
                    <ExerciseCard 
                        data={exercise}
                        onComplete={handleComplete}
                        onSaveInput={(key, val) => handleInputSave(exercise.id, key, val)}
                        savedValues={Object.keys(userInputs)
                            .filter(k => k.startsWith(exercise.id))
                            .reduce((obj, k) => {
                                // Extract original key from composite key "exerciseId_inputKey"
                                const inputKey = k.replace(`${exercise.id}_`, '');
                                obj[inputKey] = userInputs[k];
                                return obj;
                            }, {} as Record<string, string>)
                        }
                    />
                </div>
            ))}
        </div>

      </main>

      {/* Footer / Progress */}
      <ProgressBar 
        progress={progress}
        maxProgress={MAX_PROGRESS}
        quote={quote}
      />

    </div>
  );
}

export default App;