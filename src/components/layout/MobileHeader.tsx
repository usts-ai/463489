import React from 'react';
import { motion } from 'framer-motion';
import Avatar from '../ui/Avatar';
import { users } from '../../data/mockData';

interface MobileHeaderProps {
  title: string;
  showProfile?: boolean;
  onBackClick?: () => void;
  showBackButton?: boolean;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({ 
  title, 
  showProfile = true, 
  onBackClick,
  showBackButton = false
}) => {
  return (
    <motion.header
      className="bg-white py-4 px-5 flex items-center justify-between shadow-sm z-20"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3">
        {showBackButton && (
          <motion.button
            onClick={onBackClick}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100"
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </motion.button>
        )}
        <h1 className="font-bold text-gray-800 text-lg">{title}</h1>
      </div>
      
      {showProfile && (
        <div className="flex items-center gap-4">
          <motion.button
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100"
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </motion.button>
          <motion.button
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 relative"
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </motion.button>
          <Avatar 
            src={users[0].avatar} 
            alt={users[0].name} 
            size="sm"
          />
        </div>
      )}
    </motion.header>
  );
};

export default MobileHeader;
