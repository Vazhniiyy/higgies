import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../shared/components/ui/Card';
import { Button } from '../../shared/components/ui/Button';
import { MessageCircle } from 'lucide-react';
import { ConfidenceMeter } from '../../shared/components/ui/ConfidenceMeter';

interface Message {
    id: string;
    sender: 'bot' | 'user';
    text: string;
}

interface Option {
    text: string;
    naturalness: number; // -10 to +10 change in confidence
    response: string;
    nextStep?: number;
}

const SCENARIO = {
    intro: "You enter a cozy cafe in Berlin-Mitte. The barista looks at you.",
    startMessage: "Hallo! Was darf es sein?",
    steps: [
        {
            id: 0,
            options: [
                { text: "Ich nehme einen Kaffee, bitte.", naturalness: 10, response: "Gerne! Mit Milch und Zucker?", nextStep: 1 },
                { text: "Ein Bier, schnell!", naturalness: -20, response: "Ähm... es ist 9 Uhr morgens. Sicher? Vielleicht lieber einen Kaffee?", nextStep: 1 },
                { text: "Ich will trinken.", naturalness: -10, response: "Okay... Kaffee oder Tee?", nextStep: 1 }
            ]
        },
        {
            id: 1,
            options: [
                { text: "Ja, bitte.", naturalness: 5, response: "Alles klar, kommt sofort. Das macht 3,50 Euro." },
                { text: "Nein, schwarz.", naturalness: 10, response: "Super. Ein schwarzer Kaffee. 3,50 Euro bitte." },
                { text: "Was kostet das?", naturalness: 0, response: "3,50 Euro." }
            ]
        }
    ]
};

export const BerlinStory: React.FC<{ onComplete: (xp: number) => void }> = ({ onComplete }) => {
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', sender: 'bot', text: SCENARIO.startMessage }
    ]);
    const [step, setStep] = useState(0);
    const [finished, setFinished] = useState(false);
    const [confidence, setConfidence] = useState(50); // Start neutral

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleOptionClick = (option: Option) => {
        // Add user message
        const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: option.text };
        setMessages(prev => [...prev, userMsg]);

        // Adjust Confidence
        setConfidence(prev => Math.min(100, Math.max(0, prev + option.naturalness)));

        // Simulate thinking delay
        setTimeout(() => {
            const botMsg: Message = { id: (Date.now() + 1).toString(), sender: 'bot', text: option.response };
            setMessages(prev => [...prev, botMsg]);

            if (option.nextStep !== undefined) {
                setStep(option.nextStep);
            } else {
                setFinished(true);
            }
        }, 800);
    };

    return (
        <div className="max-w-xl mx-auto h-[600px] flex flex-col gap-4">
            <div className="flex justify-between items-center px-4">
                <div className="flex items-center gap-2 font-bold text-gray-700">
                    <MessageCircle className="w-5 h-5 text-purple-500" />
                    <span>Café "Zum Glück"</span>
                </div>
                <ConfidenceMeter confidence={confidence} />
            </div>

            <Card className="flex-1 overflow-hidden flex flex-col p-0 bg-gray-50 border-gray-200 shadow-md">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${msg.sender === 'user'
                                    ? 'bg-purple-600 text-white rounded-br-sm'
                                    : 'bg-white border border-gray-100 text-gray-800 rounded-bl-sm'
                                }`}>
                                {msg.text}
                            </div>
                        </motion.div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <div className="p-4 bg-white border-t border-gray-100">
                    {!finished ? (
                        <div className="space-y-2">
                            <p className="text-xs text-center text-gray-400 font-medium mb-3 uppercase tracking-widest">Your Response</p>
                            <div className="flex flex-col gap-2">
                                {SCENARIO.steps.find(s => s.id === step)?.options.map((opt, i) => (
                                    <Button
                                        key={i}
                                        variant="outline"
                                        className="justify-start text-left h-auto py-3 px-4 hover:border-purple-300 hover:bg-purple-50 transition-all"
                                        onClick={() => handleOptionClick(opt)}
                                    >
                                        {opt.text}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-4 space-y-4"
                        >
                            <div>
                                <p className="text-lg font-bold text-gray-800">Conversation Complete!</p>
                                <p className="text-sm text-gray-500">Final Confidence: <span className="font-bold text-primary">{confidence}%</span></p>
                            </div>

                            <Button onClick={() => onComplete(50 + (confidence > 80 ? 20 : 0))} fullWidth className="bg-purple-600 hover:bg-purple-700 text-white">
                                Complete & Earn XP
                            </Button>
                        </motion.div>
                    )}
                </div>
            </Card>
        </div>
    );
};
