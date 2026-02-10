import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserState, Mistake } from '../types';

interface UserContextType {
    user: UserState;
    addXp: (amount: number) => void;
    incrementStreak: () => void;
    completeHiggie: (id: string, xp: number) => void;
    logMistake: (mistake: Omit<Mistake, 'id' | 'timestamp'>) => void;
    setUser: React.Dispatch<React.SetStateAction<UserState>>;
}

const defaultUser: UserState = {
    name: "Learner",
    level: 1,
    xp: 0,
    xpToNextLevel: 100,
    streak: 0,
    lastLogin: null,
    completedHiggies: [],
    recentMistakes: [],
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<UserState>(() => {
        const saved = localStorage.getItem('higgies_user');
        return saved ? JSON.parse(saved) : defaultUser;
    });

    useEffect(() => {
        localStorage.setItem('higgies_user', JSON.stringify(user));
    }, [user]);

    const addXp = (amount: number) => {
        setUser(prev => {
            let newXp = prev.xp + amount;
            let newLevel = prev.level;
            let newXpToNext = prev.xpToNextLevel;

            // Simple leveling logic: each level requires 100 * level XP
            // If we cross the threshold
            while (newXp >= newXpToNext) {
                newXp -= newXpToNext;
                newLevel += 1;
                newXpToNext = 100 * newLevel; // Quadratic scaling?? or Linear? 100 * level means L1->L2=100, L2->L3=200...
            }

            return {
                ...prev,
                xp: newXp,
                level: newLevel,
                xpToNextLevel: newXpToNext,
            };
        });
    };

    const incrementStreak = () => {
        // Basic streak logic could be more robust (checking dates)
        // For now, assume this is called if valid login/activity
        const today = new Date().toISOString().split('T')[0];
        if (user.lastLogin !== today) {
            setUser(prev => ({
                ...prev,
                streak: prev.streak + 1,
                lastLogin: today
            }));
        }
    };

    const completeHiggie = (id: string, xp: number) => {
        if (!user.completedHiggies.includes(id)) {
            setUser(prev => ({
                ...prev,
                completedHiggies: [...prev.completedHiggies, id]
            }));
        }
        addXp(xp);
        incrementStreak(); // Assume completing a task counts for streak
    };

    const logMistake = (mistakeData: Omit<Mistake, 'id' | 'timestamp'>) => {
        const newMistake: Mistake = {
            ...mistakeData,
            id: crypto.randomUUID(),
            timestamp: Date.now()
        };
        setUser(prev => ({
            ...prev,
            recentMistakes: [newMistake, ...prev.recentMistakes].slice(0, 10) // Keep last 10
        }));
    };

    return (
        <UserContext.Provider value={{ user, addXp, incrementStreak, completeHiggie, logMistake, setUser }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
