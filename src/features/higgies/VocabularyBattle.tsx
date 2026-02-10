import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../../shared/components/ui/Card';
import { Button } from '../../shared/components/ui/Button';
import { ProgressBar } from '../../shared/components/ui/ProgressBar';
import { useAdaptiveDifficulty } from '../../features/adaptive/useAdaptiveDifficulty';
import { Timer, Heart, Zap } from 'lucide-react';

interface WordPair {
    id: string;
    german: string;
    english: string;
}

const WORDS: WordPair[] = [
    { id: '1', german: 'Der Hund', english: 'The Dog' },
    { id: '2', german: 'Die Katze', english: 'The Cat' },
    { id: '3', german: 'Das Brot', english: 'The Bread' },
    { id: '4', german: 'Guten Morgen', english: 'Good Morning' },
    { id: '5', german: 'Danke', english: 'Thank you' },
    { id: '6', german: 'Auf Wiedersehen', english: 'Goodbye' },
    { id: '7', german: 'Bitte', english: 'Please' },
    { id: '8', german: 'Wasser', english: 'Water' },
];

export const VocabularyBattle: React.FC<{ onComplete: (xp: number) => void }> = ({ onComplete }) => {
    const { difficulty, updateAccuracy } = useAdaptiveDifficulty();

    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [options, setOptions] = useState<string[]>([]);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(difficulty === 'hard' ? 15 : difficulty === 'medium' ? 25 : 40);
    const [gameOver, setGameOver] = useState(false);

    // New Features state
    const [lives, setLives] = useState(3);
    const [combo, setCombo] = useState(0);
    const [maxCombo, setMaxCombo] = useState(0);

    const initialTime = difficulty === 'hard' ? 15 : difficulty === 'medium' ? 25 : 40;

    // Game Logic
    useEffect(() => {
        if (gameOver) return;

        // Safety check for index
        if (currentWordIndex >= WORDS.length) {
            setGameOver(true);
            return;
        }

        const currentWord = WORDS[currentWordIndex];
        // Generate options: 1 correct + 3 random
        const distractors = WORDS
            .filter(w => w.id !== currentWord.id)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3)
            .map(w => w.english);

        const allOptions = [currentWord.english, ...distractors].sort(() => 0.5 - Math.random());
        setOptions(allOptions);

    }, [currentWordIndex, gameOver]);

    // Timer
    useEffect(() => {
        if (gameOver || lives === 0) return; // Stop timer if game over or no lives
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    // If time runs out, it's an incorrect answer
                    setSelectedOption("TIME_OUT"); // Indicate time out
                    setIsCorrect(false);
                    updateAccuracy(false);
                    setLives(prevLives => {
                        const newLives = prevLives - 1;
                        if (newLives === 0) {
                            setTimeout(() => setGameOver(true), 1000);
                        }
                        return newLives;
                    });
                    setCombo(0);

                    // Auto advance after short delay for time out
                    setTimeout(() => {
                        if (currentWordIndex < WORDS.length - 1 && lives > 1) { // Only advance if still alive
                            setCurrentWordIndex(prevIndex => prevIndex + 1);
                            setSelectedOption(null);
                            setIsCorrect(null);
                            setTimeLeft(initialTime); // Reset timer for next word
                        } else {
                            setGameOver(true);
                        }
                    }, 1000);
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [currentWordIndex, gameOver, lives, initialTime]); // Depend on currentWordIndex to reset timer

    const handleOptionSelect = (option: string) => {
        if (selectedOption !== null) return; // Block multiple clicks

        setSelectedOption(option);
        const correct = option === WORDS[currentWordIndex].english;
        setIsCorrect(correct);

        updateAccuracy(correct); // Track for adaptive difficulty

        if (correct) {
            const multiplier = 1 + (combo * 0.1);
            setScore(prev => Math.floor(prev + (10 * multiplier)));
            setCombo(prev => {
                const newCombo = prev + 1;
                if (newCombo > maxCombo) setMaxCombo(newCombo);
                return newCombo;
            });
        } else {
            setLives(prev => {
                const newLives = prev - 1;
                if (newLives === 0) {
                    setTimeout(() => setGameOver(true), 1000);
                }
                return newLives;
            });
            setCombo(0);
        }

        // Auto advance after short delay
        setTimeout(() => {
            if (lives > 0 || correct) { // Only advance if alive or if it was correct (to show correct answer before game over)
                if (currentWordIndex < WORDS.length - 1) {
                    setCurrentWordIndex(prev => prev + 1);
                    setSelectedOption(null);
                    setIsCorrect(null);
                    setTimeLeft(initialTime); // Reset timer for next word
                } else {
                    setGameOver(true);
                }
            }
        }, 1000);
    };

    const handleFinish = () => {
        onComplete(score);
    };

    if (gameOver) {
        return (
            <Card className="max-w-md mx-auto text-center py-10">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                >
                    <h2 className="text-3xl font-bold mb-4">{lives > 0 ? "Level Complete!" : "Game Over"}</h2>
                    <div className="text-6xl mb-6">{lives > 0 ? "🎉" : "💀"}</div>

                    <div className="flex justify-center gap-8 mb-6">
                        <div className="text-center">
                            <div className="text-sm text-gray-400 uppercase font-bold">Score</div>
                            <div className="text-2xl font-bold text-primary">{score} XP</div>
                        </div>
                        <div className="text-center">
                            <div className="text-sm text-gray-400 uppercase font-bold">Max Combo</div>
                            <div className="text-2xl font-bold text-yellow-500">x{maxCombo}</div>
                        </div>
                    </div>

                    <Button onClick={handleFinish} fullWidth size="lg">Return to Dashboard</Button>
                </motion.div>
            </Card>
        );
    }

    return (
        <div className="max-w-xl mx-auto space-y-6">
            <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-red-500">
                        <Heart className="w-5 h-5 fill-red-500" />
                        <span className="font-bold">{lives}</span>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-500">
                        <Zap className="w-5 h-5 fill-yellow-500" />
                        <span className="font-bold">x{combo}</span>
                    </div>
                </div>

                <div className="flex items-center gap-2 text-gray-500 font-mono">
                    <Timer className="w-5 h-5" />
                    <span className={`text-xl font-bold ${timeLeft < 10 ? 'text-red-500' : 'text-gray-700'}`}>
                        {timeLeft}s
                    </span>
                </div>
            </div>

            <ProgressBar progress={(currentWordIndex / WORDS.length) * 100} />

            <div className="relative">
                <Card className="py-12 text-center bg-gray-50 border-none shadow-inner mb-6 relative overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.h2
                            key={currentWordIndex}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            className="text-4xl font-bold text-gray-800 relative z-10"
                        >
                            {WORDS[currentWordIndex]?.german}
                        </motion.h2>
                    </AnimatePresence>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {options.map((option, idx) => {
                        let btnVariant: 'outline' | 'primary' | 'secondary' = 'outline';
                        let extraClasses = "";

                        if (selectedOption === option) {
                            if (isCorrect) {
                                btnVariant = 'primary';
                                extraClasses = "!bg-green-500 !border-green-500 !text-white";
                            } else {
                                btnVariant = 'secondary';
                                extraClasses = "!bg-red-500 !border-red-500 !text-white";
                            }
                        }

                        return (
                            <Button
                                key={idx}
                                variant={btnVariant as any}
                                className={`h-16 text-lg transition-all ${extraClasses}`}
                                onClick={() => handleOptionSelect(option)}
                                disabled={selectedOption !== null}
                            >
                                {option}
                            </Button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
