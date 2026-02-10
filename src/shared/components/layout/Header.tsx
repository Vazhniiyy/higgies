import React from 'react';
import { useUser } from '../../../context/UserContext';
import { Flame, Star, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

export const Header: React.FC = () => {
    const { user } = useUser();

    return (
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">
                    H
                </div>
                <span className="font-bold text-xl tracking-tight text-gray-800">higgies</span>
            </div>

            <div className="flex items-center gap-4 md:gap-8">
                {/* Level / XP */}
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                    <Trophy className="w-4 h-4 text-yellow-500" />
                    <span>Lvl {user.level}</span>
                    <div className="w-px h-4 bg-gray-300 mx-1"></div>
                    <Star className="w-4 h-4 text-primary" />
                    <span>{user.xp} XP</span>
                </div>

                {/* Streak */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-1.5 text-orange-500 font-bold bg-orange-50 px-3 py-1.5 rounded-full border border-orange-100"
                >
                    <Flame className="w-5 h-5 fill-orange-500" />
                    <span>{user.streak}</span>
                </motion.div>

                {/* Avatar Placeholder */}
                <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold border-2 border-white shadow-sm">
                    {user.name.charAt(0)}
                </div>
            </div>
        </header>
    );
};
