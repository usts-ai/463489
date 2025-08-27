import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../../data/mockData';
import Avatar from './Avatar';
import ProgressBar from './ProgressBar';

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
  delay?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick, delay = 0 }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date);
  };

  const categoryColors: Record<string, string> = {
    'Web': 'bg-blue-500',
    'Mobile': 'bg-purple-500',
    'Backend': 'bg-green-500',
    'Design': 'bg-pink-500',
    'Marketing': 'bg-yellow-500',
  };

  const progressColor = project.progress < 30 ? '#f87171' : 
                        project.progress < 70 ? '#fbbb38' : 
                        '#4ade80';

  const getTaskStatusCounts = () => {
    const counts = {
      'à faire': 0,
      'en cours': 0,
      'terminé': 0
    };
    
    project.tasks.forEach(task => {
      counts[task.status]++;
    });
    
    return counts;
  };

  const taskCounts = getTaskStatusCounts();

  return (
    <motion.div
      className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      layout
    >
      <div className="relative">
        <div className="h-2 w-full" style={{ backgroundColor: categoryColors[project.category] || '#007BFF' }}></div>
        <div className="p-5">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="font-bold text-gray-800 text-lg">{project.name}</h2>
              <p className="text-gray-600 text-sm mt-1">{project.description}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between mb-4">
            <div className="text-xs text-gray-500">
              <span>Début: {formatDate(project.startDate)}</span>
              <span className="mx-2">•</span>
              <span>Fin: {formatDate(project.endDate)}</span>
            </div>
          </div>
          
          <div className="mb-4">
            <ProgressBar 
              value={project.progress} 
              label="Progression" 
              color={progressColor}
            />
          </div>
          
          <div className="flex items-center justify-between mb-3">
            <div className="flex space-x-2">
              <div className="px-2 py-1 bg-gray-100 rounded-md text-xs text-gray-600">
                {taskCounts['à faire']} à faire
              </div>
              <div className="px-2 py-1 bg-purple-100 rounded-md text-xs text-purple-600">
                {taskCounts['en cours']} en cours
              </div>
              <div className="px-2 py-1 bg-green-100 rounded-md text-xs text-green-600">
                {taskCounts['terminé']} terminé
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex -space-x-2">
              {project.teamMembers.slice(0, 4).map((member) => (
                <Avatar 
                  key={member.id}
                  src={member.avatar}
                  alt={member.name}
                  size="sm"
                  className="border-2 border-white"
                />
              ))}
              {project.teamMembers.length > 4 && (
                <div className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
                  +{project.teamMembers.length - 4}
                </div>
              )}
            </div>
            <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: `${categoryColors[project.category]}20`, color: categoryColors[project.category] || '#007BFF' }}>
              {project.category}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
