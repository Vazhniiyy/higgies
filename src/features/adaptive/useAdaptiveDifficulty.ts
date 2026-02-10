import { useState, useEffect } from 'react';
import { useUser } from '../../context/UserContext';

export type Difficulty = 'easy' | 'medium' | 'hard';

interface UseAdaptiveDifficultyProps {
    onDifficultyChange?: (newDifficulty: Difficulty) => void;
}

export const useAdaptiveDifficulty = ({ onDifficultyChange }: UseAdaptiveDifficultyProps = {}) => {
    const { user, setUser } = useUser();
    
    // In a real app, this might come from UserContext. For now, local state derived from user if we stored it there
    // But since UserContext doesn't have it yet, we'll just use local for the session or update UserContext later.
    // Let's assume we want to use the user's global difficulty setting.
    
    const [sessionAccuracy, setSessionAccuracy] = useState<number[]>([]);

    const updateAccuracy = (isCorrect: boolean) => {
        setSessionAccuracy(prev => [...prev, isCorrect ? 1 : 0]);
    };

    const getDifficulty = (): Difficulty => {
        return user.difficulty || 'medium';
    };

    // Calculate accuracy and adjust difficulty
    useEffect(() => {
        if (sessionAccuracy.length < 5) return; // Need at least 5 data points

        const correctCount = sessionAccuracy.filter(r => r === 1).length;
        const accuracy = correctCount / sessionAccuracy.length;
        const currentDiff = getDifficulty();
        let newDiff = currentDiff;

        if (accuracy > 0.8 && currentDiff !== 'hard') {
            newDiff = currentDiff === 'easy' ? 'medium' : 'hard';
        } else if (accuracy < 0.4 && currentDiff !== 'easy') {
            newDiff = currentDiff === 'hard' ? 'medium' : 'easy';
        }

        if (newDiff !== currentDiff) {
            // Update User Context
            setUser(prev => ({ ...prev, difficulty: newDiff }));
            onDifficultyChange?.(newDiff);
            setSessionAccuracy([]); // Reset for new level tracking
        }

    }, [sessionAccuracy, user.difficulty, setUser, onDifficultyChange]);

    return {
        difficulty: getDifficulty(),
        updateAccuracy
    };
};
