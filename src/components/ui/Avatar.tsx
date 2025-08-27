import React from 'react';
import { motion } from 'framer-motion';

interface AvatarProps {
  src: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'busy' | 'away';
  className?: string;
  onClick?: () => void;
}

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Avatar',
  size = 'md',
  status,
  className = '',
  onClick,
}) => {
  const sizeClass = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };
  
  const statusColorClass = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    busy: 'bg-red-500',
    away: 'bg-yellow-400',
  };
  
  const statusSizeClass = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-3.5 h-3.5',
  };
  
  return (
    <div className="relative">
      <motion.div
        className={`${sizeClass[size]} rounded-full overflow-hidden ${className} ${onClick ? 'cursor-pointer' : ''}`}
        whileHover={onClick ? { scale: 1.05 } : undefined}
        whileTap={onClick ? { scale: 0.95 } : undefined}
        onClick={onClick}
      >
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </motion.div>
      
      {status && (
        <span 
          className={`absolute bottom-0 right-0 ${statusColorClass[status]} ${statusSizeClass[size]} rounded-full border-2 border-white`}
        />
      )}
    </div>
  );
};

export default Avatar;
