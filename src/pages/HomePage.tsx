import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MobileHeader from '../components/layout/MobileHeader';
import BottomNavBar from '../components/layout/BottomNavBar';
import ProjectCard from '../components/ui/ProjectCard';
import TaskCard from '../components/ui/TaskCard';
import Card from '../components/ui/Card';
import Chart from '../components/ui/Chart';
import { projects, projectAnalytics } from '../data/mockData';

const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 300, damping: 24 }
    }
  };

  const currentProject = projects[1]; // Application mobile project
  const upcomingTasks = currentProject.tasks.filter(task => task.status !== 'terminé')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  const getNavIcon = (iconName: string, isActive: boolean) => {
    const activeColor = "#007BFF";
    const inactiveColor = "#6B7280";
    const color = isActive ? activeColor : inactiveColor;

    switch (iconName) {
      case 'dashboard':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        );
      case 'projects':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
          </svg>
        );
      case 'tasks':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
        );
      case 'messages':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        );
      case 'profile':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        );
      default:
        return null;
    }
  };

  const navItems = [
    { icon: getNavIcon('dashboard', activeTab === 'dashboard'), label: 'Accueil', isActive: activeTab === 'dashboard', onClick: () => setActiveTab('dashboard') },
    { icon: getNavIcon('projects', activeTab === 'projects'), label: 'Projets', isActive: activeTab === 'projects', onClick: () => setActiveTab('projects') },
    { icon: getNavIcon('tasks', activeTab === 'tasks'), label: 'Tâches', isActive: activeTab === 'tasks', onClick: () => setActiveTab('tasks') },
    { icon: getNavIcon('messages', activeTab === 'messages'), label: 'Messages', isActive: activeTab === 'messages', onClick: () => setActiveTab('messages') },
    { icon: getNavIcon('profile', activeTab === 'profile'), label: 'Profil', isActive: activeTab === 'profile', onClick: () => setActiveTab('profile') },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <MobileHeader title="TaskFlow" />
      
      <main className="px-4 pt-4 pb-24">
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">Bienvenue !</h2>
            <span className="text-sm text-gray-500">27 août 2025</span>
          </div>
          <p className="text-gray-600 text-sm mt-1">
            Voici un aperçu de vos projets et tâches
          </p>
        </motion.div>
        
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Projet en cours */}
          <motion.div variants={itemVariants}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-gray-800">Projet en cours</h3>
              <button className="text-sm text-[#007BFF]">Voir tous</button>
            </div>
            <ProjectCard project={currentProject} />
          </motion.div>
          
          {/* Progress Charts */}
          <motion.div variants={itemVariants}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-gray-800">Progression des projets</h3>
            </div>
            <Chart 
              data={projectAnalytics.completionRate} 
              title="Taux de complétion"
              type="bar"
              colors={['#4ade80', '#a78bfa', '#60a5fa']}
            />
          </motion.div>
          
          {/* Tâches à venir */}
          <motion.div variants={itemVariants}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-gray-800">Tâches à venir</h3>
              <button className="text-sm text-[#007BFF]">Voir toutes</button>
            </div>
            <div className="space-y-3">
              {upcomingTasks.map((task, index) => (
                <TaskCard key={task.id} task={task} delay={index * 0.1} />
              ))}
            </div>
          </motion.div>
          
          {/* Statistiques */}
          <motion.div variants={itemVariants}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-gray-800">Statistiques</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-4">
                <h4 className="text-sm text-gray-600 mb-1">Tâches terminées</h4>
                <p className="text-2xl font-bold text-[#007BFF]">{projectAnalytics.tasksByStatus.terminé}</p>
              </Card>
              <Card className="p-4">
                <h4 className="text-sm text-gray-600 mb-1">En cours</h4>
                <p className="text-2xl font-bold text-purple-500">{projectAnalytics.tasksByStatus["en cours"]}</p>
              </Card>
              <Card className="p-4">
                <h4 className="text-sm text-gray-600 mb-1">À faire</h4>
                <p className="text-2xl font-bold text-gray-500">{projectAnalytics.tasksByStatus["à faire"]}</p>
              </Card>
              <Card className="p-4">
                <h4 className="text-sm text-gray-600 mb-1">Projets actifs</h4>
                <p className="text-2xl font-bold text-green-500">{projects.length}</p>
              </Card>
            </div>
          </motion.div>
          
          {/* Échéances à venir */}
          <motion.div variants={itemVariants}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-gray-800">Échéances à venir</h3>
            </div>
            <Card className="p-4">
              {projectAnalytics.upcomingDeadlines.map((deadline, index) => {
                const date = new Date(deadline.date);
                const formattedDate = new Intl.DateTimeFormat('fr-FR', {
                  day: 'numeric',
                  month: 'short'
                }).format(date);
                
                return (
                  <div key={index} className={`flex items-center justify-between py-2 ${index < projectAnalytics.upcomingDeadlines.length - 1 ? 'border-b border-gray-100' : ''}`}>
                    <div>
                      <p className="font-medium text-sm">{deadline.task}</p>
                      <p className="text-xs text-gray-500">{deadline.project}</p>
                    </div>
                    <span className="text-xs font-medium px-2 py-1 bg-red-50 text-red-600 rounded-full">
                      {formattedDate}
                    </span>
                  </div>
                );
              })}
            </Card>
          </motion.div>
          
          {/* Bouton d'action */}
          <motion.div 
            className="fixed bottom-24 right-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: 1 
            }}
          >
            <button className="bg-[#007BFF] w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-[#0056b3] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </motion.div>
        </motion.section>
      </main>
      
      <BottomNavBar items={navItems} />
    </div>
  );
};

export default HomePage;
