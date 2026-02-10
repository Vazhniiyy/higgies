import React, { useState } from 'react';
import { Card } from '../../shared/components/ui/Card';
import { Button } from '../../shared/components/ui/Button';
import { VocabularyBattle } from '../higgies/VocabularyBattle';
import { GrammarFixer } from '../higgies/GrammarFixer';
import { motion } from 'framer-motion';

export const DailyHiggie: React.FC<{ onComplete: (xp: number) => void }> = ({ onComplete }) => {
    const [stage, setStage] = useState<'intro' | 'vocab' | 'grammar' | 'outro'>('intro');
    const [totalXp, setTotalXp] = useState(0);

    const handleIntroNext = () => setStage('vocab');

    const handleVocabComplete = (xp: number) => {
        setTotalXp(prev => prev + xp);
        setStage('grammar');
    };

    const handleGrammarComplete = (xp: number) => {
        setTotalXp(prev => prev + xp);
        setStage('outro');
    };

    const handleFinish = () => {
        onComplete(totalXp + 50); // Bonus XP
    };

    if (stage === 'intro') {
        return (
            <Card className="max-w-md mx-auto text-center py-10 space-y-6">
                <h2 className="text-3xl font-bold">Daily Challenge 📅</h2>
                <p className="text-gray-500">
                    Ready for your daily brain booster?
                    <br />Today: Vocabulary Warmup + Grammar Fix.
                </p>
                <div className="flex justify-center gap-4 text-sm font-bold text-gray-400">
                    <span className="bg-orange-50 text-orange-500 px-3 py-1 rounded-full">Part 1: Words</span>
                    <span className="bg-blue-50 text-blue-500 px-3 py-1 rounded-full">Part 2: Grammar</span>
                </div>
                <Button onClick={handleIntroNext} fullWidth size="lg">Start Daily Higgie</Button>
            </Card>
        );
    }

    if (stage === 'vocab') {
        return <VocabularyBattle onComplete={handleVocabComplete} />;
    }

    if (stage === 'grammar') {
        return <GrammarFixer onComplete={handleGrammarComplete} />;
    }

    return (
        <Card className="max-w-md mx-auto text-center py-10">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
            >
                <h2 className="text-3xl font-bold mb-4">Daily Goal Met!</h2>
                <div className="text-6xl mb-6">🔥</div>
                <p className="text-gray-500 mb-2">Total XP Earned:</p>
                <div className="text-4xl font-bold text-primary mb-8">{totalXp + 50}</div>
                <p className="text-xs text-gray-400 mb-6">Includes +50 Bonus XP</p>

                <Button onClick={handleFinish} fullWidth size="lg">Claim Reward</Button>
            </motion.div>
        </Card>
    );
};
