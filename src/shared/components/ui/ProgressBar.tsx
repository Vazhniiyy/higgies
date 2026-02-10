import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
    progress: number; // 0 to 100
    color?: string; // Tailwind color class like 'bg-primary'
    height?: string; // height class
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
    progress,
    color = 'bg-primary',
    height = 'h-3'
}) => {
    return (
        <div className={`w-full bg-gray-100 rounded-full overflow-hidden ${height}`}>
            <motion.div
                className={`${height} ${color} rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
            />
        </div>
    );
};
