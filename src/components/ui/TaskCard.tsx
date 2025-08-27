import React from 'react';
import { motion } from 'framer-motion';
import { Task } from '../../data/mockData';
import Avatar from './Avatar';
import ProgressBar from './ProgressBar';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
  delay?: number;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick, delay = 0 }) => {
  const priorityColors = {
    'basse': 'bg-blue-100 text-blue-800',
    'moyenne': 'bg-amber-100 text-amber-800',
    'haute': 'bg-red-100 text-red-800',
  };

  const statusColors = {
    'à faire': 'bg-gray-100 text-gray-800',
    'en cours': 'bg-purple-100 text-purple-800',
    'terminé': 'bg-green-100 text-green-800',
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'short',
    }).format(date);
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow"
      whileHover={{ y: -4, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate pr-2">{task.title}</h3>
        <span className={`${priorityColors[task.priority]} text-xs px-2 py-1 rounded-full`}>
          {task.priority}
        </span>
      </div>

      <p className="text-gray-600 text-xs sm:text-sm line-clamp-2 mb-3">{task.description}</p>

      <div className="flex items-center justify-between mb-3">
        <span className={`${statusColors[task.status]} text-xs px-2 py-1 rounded-full`}>
          {task.status}
        </span>
        <span className="text-gray-500 text-xs">Échéance: {formatDate(task.dueDate)}</span>
      </div>

      <ProgressBar value={task.progress} size="sm" />

      <div className="mt-3 flex items-center justify-between">
        <div className="flex -space-x-2">
          {task.assignedTo.slice(0, 3).map((user) => (
            <Avatar key={user.id} src={user.avatar} alt={user.name} size="sm" className="border-2 border-white" />
          ))}
          {task.assignedTo.length > 3 && (
            <div className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
              +{task.assignedTo.length - 3}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;
