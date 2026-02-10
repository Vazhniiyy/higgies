import { useUser } from '../../context/UserContext';
import type { Mistake } from '../../types';

export const useSpacedRepetition = () => {
    const { user, setUser } = useUser();

    const logMistakeInSRS = (item: { id: string, type: 'word' | 'grammar', content: string, translation?: string }) => {
        const today = Date.now();
        // 1 day in ms = 86400000
        const nextReview = today + 86400000; 

        const newMistake: Mistake = {
            id: item.id,
            question: item.content, // simplifying mapping
            userAnswer: '', // Not needed for pure tracking
            correctAnswer: item.translation || '',
            explanation: '',
            timestamp: today,
            nextReviewDate: nextReview,
            reviewStage: 1
        };

        setUser(prev => {
            // Check if exists
            const existing = prev.recentMistakes.find(m => m.id === item.id);
            if (existing) {
                return {
                    ...prev,
                    recentMistakes: prev.recentMistakes.map(m => 
                        m.id === item.id 
                        ? { ...m, timestamp: today, nextReviewDate: nextReview, reviewStage: 1 } // Reset stage on failure
                        : m
                    )
                };
            }
            return {
                ...prev,
                recentMistakes: [...prev.recentMistakes, newMistake]
            };
        });
    };

    const markReviewed = (id: string, success: boolean) => {
        setUser(prev => {
             return {
                 ...prev,
                 recentMistakes: prev.recentMistakes.map(m => {
                     if (m.id !== id) return m;
                     
                     if (success) {
                         // Increase interval
                         const nextStage = (m.reviewStage || 1) + 1;
                         const days = nextStage === 2 ? 3 : nextStage === 3 ? 7 : 30;
                         return {
                             ...m,
                             reviewStage: nextStage,
                             nextReviewDate: Date.now() + (days * 86400000)
                         };
                     } else {
                         // Reset
                         return {
                             ...m,
                             reviewStage: 1,
                             nextReviewDate: Date.now() + 86400000
                         };
                     }
                 })
             };
        });
    };

    const getDueReviews = () => {
        const now = Date.now();
        return user.recentMistakes.filter(m => m.nextReviewDate && m.nextReviewDate <= now);
    };

    return {
        logMistakeInSRS,
        getDueReviews,
        markReviewed
    };
};
