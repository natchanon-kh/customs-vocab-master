import React, { useState } from 'react';
import MainMenu from './components/MainMenu';
import QuizGame from './components/QuizGame';
import Summary from './components/Summary';
import { CategoryId, AnswerRecord, GameState } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<'menu' | 'game' | 'summary'>('menu');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [lastResults, setLastResults] = useState<{ score: number; history: AnswerRecord[] } | null>(null);

  const handleSelectCategory = (id: CategoryId) => {
    setSelectedCategory(id);
    setView('game');
  };

  const handleGameFinish = (score: number, history: AnswerRecord[]) => {
    setLastResults({ score, history });
    setView('summary');
  };

  const handleRestart = () => {
    // Resetting view to game triggers the useEffect in QuizGame
    setView('game');
  };

  const handleHome = () => {
    setSelectedCategory(null);
    setLastResults(null);
    setView('menu');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-brand-100 selection:text-brand-900">
      {view === 'menu' && (
        <MainMenu onSelectCategory={handleSelectCategory} />
      )}
      
      {view === 'game' && selectedCategory && (
        <QuizGame 
          category={selectedCategory} 
          onFinish={handleGameFinish}
          onBack={handleHome}
        />
      )}

      {view === 'summary' && lastResults && (
        <Summary 
          score={lastResults.score} 
          total={lastResults.history.length}
          history={lastResults.history}
          onRestart={handleRestart}
          onHome={handleHome}
        />
      )}
      
      <footer className="py-6 text-center text-slate-400 text-sm">
        <p>© 2024 Customs Vocab Master.</p>
        <p className="text-xs mt-1">พัฒนาเพื่อการศึกษา รวบรวมคำศัพท์จาก พ.ร.บ. ศุลกากร 2560</p>
        <p className="text-xs mt-1">By Marvelouz</p>
      </footer>
    </div>
  );
};

export default App;