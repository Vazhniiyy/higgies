import React from 'react';
import { motion } from 'framer-motion';

interface ConfidenceMeterProps {
    confidence: number; // 0-100
}

export const ConfidenceMeter: React.FC<ConfidenceMeterProps> = ({ confidence }) => {
    return (
        <div className="flex flex-col gap-1 w-full max-w-[120px]">
            <div className="flex justify-between text-xs font-bold text-gray-500 uppercase tracking-wider">
                <span>Confidence</span>
                <span>{confidence}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                    className={`h-full rounded-full ${confidence > 80 ? 'bg-green-500' : confidence > 50 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${confidence}%` }}
                    transition={{ duration: 0.5 }}
                />
            </div>
        </div>
    );
};
