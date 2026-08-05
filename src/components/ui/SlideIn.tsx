import React from 'react';
import { motion } from 'framer-motion';

interface SlideInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
}

export function SlideIn({ 
  children, 
  delay = 0, 
  direction = 'up',
  className = '' 
}: SlideInProps) {
  // Direction ke hisab se initial offset set karenge
  const getInitialOffset = () => {
    switch (direction) {
      case 'up': return { y: 35, x: 0 };
      case 'down': return { y: -35, x: 0 };
      case 'left': return { x: 35, y: 0 };
      case 'right': return { x: -35, y: 0 };
      default: return { y: 35, x: 0 };
    }
  };

  const initial = getInitialOffset();

  return (
    <motion.div
      initial={{ opacity: 0, ...initial }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} // Trigger jab element 60px viewport me aaye
      transition={{
        duration: 0.6,
        delay: delay,
        ease: [0.21, 0.47, 0.32, 0.98], // Premium fluid ease
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}