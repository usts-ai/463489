import React from 'react';
import { motion } from 'framer-motion';
import { Message, User } from '../../data/mockData';
import Avatar from './Avatar';

interface MessageProps {
  message: Message;
  sender: User;
  isCurrentUser: boolean;
}

const MessageBubble: React.FC<MessageProps> = ({ message, sender, isCurrentUser }) => {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <motion.div
      className={`flex items-end gap-2 mb-4 ${isCurrentUser ? 'flex-row-reverse' : 'flex-row'}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {!isCurrentUser && (
        <Avatar src={sender.avatar} alt={sender.name} size="sm" />
      )}
      <div 
        className={`
          ${isCurrentUser 
            ? 'bg-[#007BFF] text-white rounded-tl-xl rounded-tr-xl rounded-bl-xl' 
            : 'bg-gray-100 text-gray-800 rounded-tl-xl rounded-tr-xl rounded-br-xl'
          }
          p-3 max-w-[75%] shadow-sm
        `}
      >
        {!isCurrentUser && (
          <div className="font-medium text-xs mb-1">{sender.name}</div>
        )}
        <p className="text-sm">{message.text}</p>
        <div className={`text-xs mt-1 ${isCurrentUser ? 'text-blue-100' : 'text-gray-500'} text-right`}>
          {formatTime(message.timestamp)}
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;
