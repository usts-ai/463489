export interface User {
  id: string;
  name: string;
  avatar: string;
  role: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'à faire' | 'en cours' | 'terminé';
  priority: 'basse' | 'moyenne' | 'haute';
  dueDate: string;
  assignedTo: User[];
  progress: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  teamMembers: User[];
  tasks: Task[];
  progress: number;
  category: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  projectId: string;
}

export const users: User[] = [
  {
    id: '1',
    name: 'Thomas Martin',
    avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Chef de projet'
  },
  {
    id: '2',
    name: 'Sophie Bernard',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Designer UX'
  },
  {
    id: '3',
    name: 'Lucas Dubois',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Développeur Frontend'
  },
  {
    id: '4',
    name: 'Emma Rousseau',
    avatar: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Développeur Backend'
  },
  {
    id: '5',
    name: 'Alexandre Petit',
    avatar: 'https://images.unsplash.com/photo-1506863530036-1efeddceb993?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Testeur QA'
  }
];

export const projects: Project[] = [
  {
    id: '1',
    name: 'Refonte du site web',
    description: 'Mise à jour complète du site web avec un nouveau design et des fonctionnalités améliorées',
    startDate: '2025-08-01',
    endDate: '2025-09-15',
    teamMembers: [users[0], users[1], users[2]],
    tasks: [
      {
        id: '101',
        title: 'Maquettes UX/UI',
        description: 'Créer les maquettes pour les pages principales du site',
        status: 'terminé',
        priority: 'haute',
        dueDate: '2025-08-10',
        assignedTo: [users[1]],
        progress: 100
      },
      {
        id: '102',
        title: 'Développement frontend',
        description: 'Intégration des maquettes en HTML/CSS/JS',
        status: 'en cours',
        priority: 'haute',
        dueDate: '2025-08-20',
        assignedTo: [users[2]],
        progress: 60
      },
      {
        id: '103',
        title: 'Tests utilisateurs',
        description: 'Organiser et réaliser des tests avec des utilisateurs réels',
        status: 'à faire',
        priority: 'moyenne',
        dueDate: '2025-08-30',
        assignedTo: [users[4], users[1]],
        progress: 0
      }
    ],
    progress: 50,
    category: 'Web'
  },
  {
    id: '2',
    name: 'Application mobile',
    description: 'Développement d\'une application mobile pour les clients',
    startDate: '2025-08-15',
    endDate: '2025-10-30',
    teamMembers: [users[0], users[2], users[3], users[4]],
    tasks: [
      {
        id: '201',
        title: 'Architecture de l\'application',
        description: 'Définir l\'architecture technique de l\'application mobile',
        status: 'terminé',
        priority: 'haute',
        dueDate: '2025-08-20',
        assignedTo: [users[2], users[3]],
        progress: 100
      },
      {
        id: '202',
        title: 'Développement des fonctionnalités principales',
        description: 'Implémenter les fonctionnalités principales de l\'application',
        status: 'en cours',
        priority: 'haute',
        dueDate: '2025-09-20',
        assignedTo: [users[2], users[3]],
        progress: 40
      },
      {
        id: '203',
        title: 'Tests et débogage',
        description: 'Effectuer des tests sur différents appareils et corriger les bugs',
        status: 'à faire',
        priority: 'moyenne',
        dueDate: '2025-10-10',
        assignedTo: [users[4]],
        progress: 0
      }
    ],
    progress: 35,
    category: 'Mobile'
  },
  {
    id: '3',
    name: 'Intégration API',
    description: 'Intégration de nouvelles API pour améliorer les fonctionnalités existantes',
    startDate: '2025-08-10',
    endDate: '2025-09-05',
    teamMembers: [users[0], users[3]],
    tasks: [
      {
        id: '301',
        title: 'Documentation des API',
        description: 'Analyser et documenter les API à intégrer',
        status: 'terminé',
        priority: 'moyenne',
        dueDate: '2025-08-15',
        assignedTo: [users[3]],
        progress: 100
      },
      {
        id: '302',
        title: 'Développement des connecteurs',
        description: 'Créer les connecteurs pour les différentes API',
        status: 'en cours',
        priority: 'haute',
        dueDate: '2025-08-25',
        assignedTo: [users[3]],
        progress: 70
      },
      {
        id: '303',
        title: 'Tests d\'intégration',
        description: 'Tester l\'intégration des API dans l\'environnement de production',
        status: 'à faire',
        priority: 'haute',
        dueDate: '2025-09-01',
        assignedTo: [users[3], users[4]],
        progress: 0
      }
    ],
    progress: 65,
    category: 'Backend'
  }
];

export const messages: Message[] = [
  {
    id: '1001',
    senderId: '1',
    text: 'Bonjour à tous, nous avons une réunion demain à 10h pour discuter de l\'avancement du projet.',
    timestamp: '2025-08-27T09:15:00',
    projectId: '1'
  },
  {
    id: '1002',
    senderId: '2',
    text: 'J\'ai terminé les maquettes pour la page d\'accueil. Je peux les présenter lors de la réunion.',
    timestamp: '2025-08-27T09:20:00',
    projectId: '1'
  },
  {
    id: '1003',
    senderId: '3',
    text: 'Super ! J\'ai hâte de voir ça. Entre temps, j\'ai commencé l\'intégration du header.',
    timestamp: '2025-08-27T09:25:00',
    projectId: '1'
  },
  {
    id: '2001',
    senderId: '1',
    text: 'L\'architecture de l\'application mobile a été validée par le client.',
    timestamp: '2025-08-27T10:05:00',
    projectId: '2'
  },
  {
    id: '2002',
    senderId: '3',
    text: 'Excellent ! Nous pouvons commencer le développement des écrans principaux.',
    timestamp: '2025-08-27T10:10:00',
    projectId: '2'
  },
  {
    id: '2003',
    senderId: '4',
    text: 'J\'ai configuré l\'environnement de développement. Tout est prêt pour démarrer.',
    timestamp: '2025-08-27T10:15:00',
    projectId: '2'
  }
];

export const projectAnalytics = {
  completionRate: [
    { name: 'Refonte du site web', value: 50 },
    { name: 'Application mobile', value: 35 },
    { name: 'Intégration API', value: 65 }
  ],
  tasksByStatus: {
    'à faire': 3,
    'en cours': 3,
    'terminé': 3
  },
  upcomingDeadlines: [
    { task: 'Tests utilisateurs', date: '2025-08-30', project: 'Refonte du site web' },
    { task: 'Tests d\'intégration', date: '2025-09-01', project: 'Intégration API' },
    { task: 'Développement des fonctionnalités principales', date: '2025-09-20', project: 'Application mobile' }
  ]
};
