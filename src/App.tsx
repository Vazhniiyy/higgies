import React, { useState } from 'react';
import { UserProvider, useUser } from './context/UserContext';
import { Layout } from './shared/components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { VocabularyBattle } from './features/higgies/VocabularyBattle';
import { BerlinStory } from './features/higgies/BerlinStory';
import { GrammarFixer } from './features/higgies/GrammarFixer';
import { DailyHiggie } from './features/daily/DailyHiggie';
import type { Higgie } from './types';
import { Button } from './shared/components/ui/Button';
import { ArrowLeft } from 'lucide-react';

const AppContent: React.FC = () => {
  const { completeHiggie } = useUser();
  const [activeHiggie, setActiveHiggie] = useState<Higgie | null>(null);

  const handleStartHiggie = (higgie: Higgie) => {
    setActiveHiggie(higgie);
  };

  const handleCompleteHiggie = (xp: number) => {
    if (activeHiggie) {
      completeHiggie(activeHiggie.id, xp);
      setActiveHiggie(null); // Return to dashboard
    }
  };

  const handleExitHiggie = () => {
    setActiveHiggie(null);
  };

  return (
    <Layout>
      {activeHiggie ? (
        <div className="space-y-4">
          <Button variant="ghost" onClick={handleExitHiggie} className="mb-4 pl-0 hover:bg-transparent hover:text-primary">
            <ArrowLeft className="w-5 h-5 mr-1" /> Back to Dashboard
          </Button>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">{activeHiggie.title}</h2>
            <p className="text-gray-500">{activeHiggie.description}</p>
          </div>

          {/* Render the specific Higgie component based on type */}
          {activeHiggie.type === 'vocabulary' && (
            <VocabularyBattle onComplete={handleCompleteHiggie} />
          )}
          {activeHiggie.type === 'story' && (
            <BerlinStory onComplete={handleCompleteHiggie} />
          )}
          {activeHiggie.type === 'grammar' && (
            <GrammarFixer onComplete={handleCompleteHiggie} />
          )}
          {activeHiggie.type === 'daily' && (
            <DailyHiggie onComplete={handleCompleteHiggie} />
          )}
        </div>
      ) : (
        <Dashboard onStartHiggie={handleStartHiggie} />
      )}
    </Layout>
  );
};

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;
