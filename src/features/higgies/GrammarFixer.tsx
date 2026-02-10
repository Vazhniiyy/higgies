import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../../shared/components/ui/Card';
import { Button } from '../../shared/components/ui/Button';
import { Check, X, AlertCircle, Lightbulb } from 'lucide-react';
import { clsx } from 'clsx';

interface Question {
    id: string;
    incorrect: string;
    correct: string;
    explanation: string;
    options: string[];
    rule: string;
    examples: string[];
}

const QUESTIONS: Question[] = [
    {
        id: '1',
        incorrect: "Ich habe ein Hund.",
        correct: "Ich habe einen Hund.",
        explanation: "Der Hund (masculine) acts as the direct object (Akkusativ), so 'ein' changes to 'einen'.",
        options: ["einen", "einem", "eine", "ein"],
        rule: "Akkusativ Masculine: ein → einen",
        examples: ["Ich sehe einen Mann.", "Hast du einen Bruder?"]
    },
    {
        id: '2',
        incorrect: "Er geht nach Hause in Bus.",
        correct: "Er fährt mit dem Bus nach Hause.",
        explanation: "We use 'mit dem Bus' (Dativ) for transport vehicles. Also 'fahren' is preferred for driving/riding.",
        options: ["mit dem", "in den", "auf dem", "bei dem"],
        rule: "Transport: mit + Dativ",
        examples: ["Ich fahre mit dem Zug.", "Wir reisen mit der Bahn."]
    }
];

export const GrammarFixer: React.FC<{ onComplete: (xp: number) => void }> = ({ onComplete }) => {
    const [index, setIndex] = useState(0);
    const [selected, setSelected] = useState<string | null>(null);
    const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
    const [score, setScore] = useState(0);

    const currentQ = QUESTIONS[index];

    const handleCheck = (option: string) => {
        if (feedback) return;

        setSelected(option);
        const isCorrect = currentQ.correct.includes(option);
        setFeedback(isCorrect ? 'correct' : 'incorrect');
        if (isCorrect) setScore(s => s + 20);
    };

    const next = () => {
        if (index < QUESTIONS.length - 1) {
            setIndex(i => i + 1);
            setSelected(null);
            setFeedback(null);
        } else {
            onComplete(score);
        }
    };

    return (
        <div className="max-w-xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                        Grammar Challenge
                    </span>
                </div>
                <div className="text-sm font-bold text-gray-400">
                    {index + 1} / {QUESTIONS.length}
                </div>
            </div>

            <Card className="p-8 text-center bg-white border-2 border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
                    <motion.div
                        className="h-full bg-blue-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${((index) / QUESTIONS.length) * 100}%` }}
                    />
                </div>

                <p className="text-xl text-gray-400 mb-6 line-through decoration-red-400/50 decoration-2 select-none">
                    {currentQ.incorrect}
                </p>

                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <p className="text-2xl font-bold text-gray-800 leading-relaxed">
                        {currentQ.incorrect.split(' ').map((word, i) => {
                            const isErrorSpot = !currentQ.correct.includes(word);
                            const isSelected = selected !== null;

                            if (isErrorSpot && !isSelected) {
                                return (
                                    <span key={i} className="inline-block bg-blue-100 text-blue-800 px-2 rounded-md mx-1 border-b-2 border-blue-200">
                                        _____
                                    </span>
                                );
                            } else if (isErrorSpot && isSelected) {
                                return (
                                    <motion.span
                                        key={i}
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className={`inline-block px-2 rounded-md mx-1 font-bold ${feedback === 'correct' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600 line-through'}`}
                                    >
                                        {selected}
                                    </motion.span>
                                );
                            }
                            return <span key={i}>{word} </span>;
                        })}
                    </p>
                </div>
            </Card>

            <div className="grid grid-cols-2 gap-4">
                {currentQ.options.map((opt) => (
                    <Button
                        key={opt}
                        variant={selected === opt ? (feedback === 'correct' ? 'primary' : 'secondary') : 'outline'}
                        className={clsx(
                            "h-14 text-lg transition-all",
                            selected === opt && feedback === 'incorrect' && "!bg-red-100 !text-red-600 !border-red-200"
                        )}
                        onClick={() => handleCheck(opt)}
                        disabled={feedback !== null}
                    >
                        {opt}
                    </Button>
                ))}
            </div>

            <AnimatePresence>
                {feedback && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`rounded-2xl border overflow-hidden shadow-sm ${feedback === 'correct' ? 'bg-green-50 border-green-200' : 'bg-white border-red-200'}`}
                    >
                        <div className={`p-4 ${feedback === 'correct' ? 'text-green-800' : 'text-red-800 bg-red-50'}`}>
                            <div className="flex items-center gap-2 font-bold text-lg">
                                {feedback === 'correct' ? <Check className="w-6 h-6" /> : <X className="w-6 h-6" />}
                                {feedback === 'correct' ? 'Correct!' : 'Not quite right'}
                            </div>
                        </div>

                        <div className="p-5 bg-white space-y-4">
                            <div>
                                <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wide mb-1">
                                    <AlertCircle className="w-4 h-4" /> Explanation
                                </div>
                                <p className="text-gray-700">{currentQ.explanation}</p>
                            </div>

                            <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                                <div className="flex items-center gap-2 text-yellow-600 font-bold text-xs uppercase tracking-wide mb-2">
                                    <Lightbulb className="w-3 h-3" /> Rule: {currentQ.rule}
                                </div>
                                <ul className="text-sm text-gray-500 space-y-1 list-disc list-inside">
                                    {currentQ.examples.map((ex, i) => <li key={i}>{ex}</li>)}
                                </ul>
                            </div>

                            <Button onClick={next} fullWidth variant={feedback === 'correct' ? 'primary' : 'secondary'}>
                                {index < QUESTIONS.length - 1 ? 'Next Question' : 'Finish Challenge'}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
