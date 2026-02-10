import React from 'react';
import { useUser } from '../context/UserContext';
import { Card } from '../shared/components/ui/Card';
import { Button } from '../shared/components/ui/Button';
import { ProgressBar } from '../shared/components/ui/ProgressBar';
import { BookOpen, Mic, BrainCircuit, ArrowRight, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Higgie } from '../types';

interface DashboardProps {
    onStartHiggie: (higgie: Higgie) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onStartHiggie }) => {
    const { user } = useUser();

    const higgies: Higgie[] = [
        {
            id: 'daily-1',
            title: 'Daily Higgie',
            type: 'daily',
            description: 'Your daily mix of vocabulary and grammar.',
            level: user.level,
            xpReward: 150,
            duration: '5 min',
            completed: false
        },
        {
            id: '1',
            title: 'Vocabulary Battle',
            type: 'vocabulary',
            description: 'Match words against the clock!',
            level: 1,
            xpReward: 50,
            duration: '3 min',
            completed: false
        },
        {
            id: '2',
            title: 'Cafe Conversation',
            type: 'story',
            description: 'Order a coffee in Berlin.',
            level: 1,
            xpReward: 100,
            duration: '5 min',
            completed: false
        },
        {
            id: '3',
            title: 'Grammar Fixer',
            type: 'grammar',
            description: 'Fix the sentence mistakes.',
            level: 2,
            xpReward: 75,
            duration: '4 min',
            completed: false
        }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Hallo, {user.name}! 👋</h1>
                    <p className="text-gray-500">Ready to learn some German today?</p>
                </div>
                <div className="flex gap-2">
                    <div className="bg-orange-100 text-orange-600 px-4 py-2 rounded-xl font-bold flex items-center gap-2">
                        <Zap className="w-5 h-5" />
                        {user.streak} Day Streak
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                    <div className="flex justify-between items-center mb-4">
                        <span className="font-bold text-gray-700">Current Level</span>
                        <span className="bg-white px-3 py-1 rounded-full text-sm font-bold shadow-sm">Lvl {user.level}</span>
                    </div>
                    <div className="mb-2 flex justify-between text-sm">
                        <span>{user.xp} XP</span>
                        <span className="text-gray-400">{user.xpToNextLevel} XP to next level</span>
                    </div>
                    <ProgressBar progress={(user.xp / user.xpToNextLevel) * 100} />
                </Card>

                <Card className="bg-blue-50 border-blue-100 flex flex-col justify-center items-center text-center py-6">
                    <h3 className="text-gray-500 font-medium uppercase tracking-wider text-xs mb-1">Today's Goal</h3>
                    <div className="text-3xl font-bold text-blue-600">Daily Challenge</div>
                    <p className="text-sm text-blue-400 mt-2">Boost your streak +1</p>
                </Card>
            </div>

            {/* Featured: Daily Higgie */}
            <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-red-500" /> Daily Focus
                </h2>
                <Card
                    className="hover:shadow-md transition-shadow cursor-pointer bg-gradient-to-r from-purple-500 to-indigo-600 text-white border-none relative overflow-hidden group"
                    onClick={() => onStartHiggie(higgies[0])}
                >
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
                        <BrainCircuit className="w-32 h-32" />
                    </div>
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <span className="bg-white/20 px-2 py-1 rounded text-xs font-bold backdrop-blur-sm">Daily Mix</span>
                                <h3 className="text-2xl font-bold mt-2">{higgies[0].title}</h3>
                                <p className="text-indigo-100">{higgies[0].description}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 mt-6">
                            <Button className="bg-white text-indigo-600 hover:bg-indigo-50 border-none font-bold">
                                Start Now
                            </Button>
                            <span className="text-sm font-medium opacity-80">+150 XP Bonus</span>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Available Higgies */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-800">Practice Modules</h2>
                </div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    variants={container}
                    initial="hidden"
                    animate="show"
                >
                    {higgies.slice(1).map((higgie) => (
                        <motion.div
                            key={higgie.id}
                            variants={item}
                            whileHover={{ y: -4 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <Card
                                className="h-full flex flex-col hover:border-primary/50 cursor-pointer transition-colors"
                                onClick={() => onStartHiggie(higgie)}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`p-3 rounded-xl ${higgie.type === 'vocabulary' ? 'bg-orange-100 text-orange-600' :
                                            higgie.type === 'story' ? 'bg-purple-100 text-purple-600' :
                                                'bg-blue-100 text-blue-600'
                                        }`}>
                                        {higgie.type === 'vocabulary' && <BookOpen className="w-6 h-6" />}
                                        {higgie.type === 'story' && <Mic className="w-6 h-6" />}
                                        {higgie.type === 'grammar' && <BrainCircuit className="w-6 h-6" />}
                                    </div>
                                    <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-500">
                                        {higgie.duration}
                                    </span>
                                </div>

                                <h3 className="text-lg font-bold text-gray-800 mb-2">{higgie.title}</h3>
                                <p className="text-sm text-gray-500 mb-4 flex-1">{higgie.description}</p>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <span className="text-xs font-bold text-primary">+{higgie.xpReward} XP</span>
                                    <ArrowRight className="w-4 h-4 text-gray-300" />
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};
