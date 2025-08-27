import React from 'react';
import { motion } from 'framer-motion';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

interface BottomNavBarProps {
  items: NavItem[];
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({ items }) => {
  return (
    <motion.nav
      className="fixed bottom-0 left-0 right-0 bg-white shadow-lg rounded-t-3xl flex justify-around items-center py-2 px-4 z-50"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {items.map((item, index) => (
        <NavButton
          key={index}
          icon={item.icon}
          label={item.label}
          isActive={item.isActive}
          onClick={item.onClick}
        />
      ))}
    </motion.nav>
  );
};

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({
  icon,
  label,
  isActive = false,
  onClick,
}) => {
  return (
    <motion.button
      className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl ${
        isActive ? 'text-[#007BFF]' : 'text-gray-500'
      }`}
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
    >
      <div className="relative">
        {isActive && (
          <motion.div
            className="absolute inset-0 bg-[#007BFF] opacity-10 rounded-full -m-1"
            layoutId="navHighlight"
            transition={{ type: 'spring', duration: 0.6 }}
          />
        )}
        <div className="w-6 h-6 flex items-center justify-center">
          {icon}
        </div>
      </div>
      <span className={`text-xs mt-1 ${isActive ? 'font-medium' : 'font-normal'}`}>
        {label}
      </span>
    </motion.button>
  );
};

export default BottomNavBar;
