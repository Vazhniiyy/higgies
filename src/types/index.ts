export type HiggieType = 'vocabulary' | 'story' | 'grammar' | 'daily';

export interface Higgie {
  id: string;
  title: string;
  description: string;
  type: HiggieType;
  level: string | number; // 'A1', 'A2', or 1, 2 etc.
  xpReward: number;
  duration: string; // "5 min"
  thumbnail?: string; // Emoji or image path
  completed?: boolean;
}

export interface UserState {
  name: string;
  level: number; // 1-100
  xp: number;
  xpToNextLevel: number;
  streak: number;
  lastLogin: string | null; // ISO date string
  completedHiggies: string[]; // IDs of completed higgies
  recentMistakes: Mistake[];
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface Mistake {
  id: string;
  question: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  timestamp: number;
  nextReviewDate?: number;
  reviewStage?: number; // 1, 2, 3...
}
