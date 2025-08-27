import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  animated?: boolean;
  delay?: number;
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  onClick, 
  animated = true,
  delay = 0
}) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5, 
        ease: 'easeOut',
        delay 
      }
    }
  };

  return (
    <motion.div
      className={`bg-white rounded-xl shadow-md overflow-hidden ${className}`}
      onClick={onClick}
      initial={animated ? "hidden" : undefined}
      animate={animated ? "visible" : undefined}
      variants={cardVariants}
      whileHover={onClick ? { y: -4, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' } : undefined}
    >
      {children}
    </motion.div>
  );
};

export default Card;
