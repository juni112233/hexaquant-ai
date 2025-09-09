'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
}

export default function AnimatedCard({ children, className = '' }: AnimatedCardProps) {
  return (
    <motion.div
      whileHover={{ 
        y: -4,
        boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
      }}
      transition={{ duration: 0.2 }}
      className={`bg-white border border-gray-200 rounded-[1.25rem] p-6 shadow-sm ${className}`}
    >
      {children}
    </motion.div>
  );
}