import { FiUsers, FiCode, FiBarChart2, FiCheckCircle } from 'react-icons/fi';

// Données pour les cartes statistiques
export const statsData = [
  {
    id: 1,
    title: "Utilisateurs Actifs",
    value: 1248,
    icon: FiUsers,
    color: "bg-blue-500 text-white",
    percentage: 12.5,
    positive: true
  },
  {
    id: 2,
    title: "Projets en Cours",
    value: 37,
    icon: FiCode,
    color: "bg-purple-500 text-white",
    percentage: 8.2,
    positive: true
  },
  {
    id: 3,
    title: "Performance Système",
    value: 94,
    icon: FiBarChart2,
    color: "bg-green-500 text-white",
    percentage: 3.1,
    positive: true
  },
  {
    id: 4,
    title: "Tâches Complétées",
    value: 842,
    icon: FiCheckCircle,
    color: "bg-amber-500 text-white",
    percentage: 5.7,
    positive: true
  }
];

// Données pour le graphique d'activité
export const activityData = [
  { name: 'Jan', utilisateurs: 120, projets: 15 },
  { name: 'Fév', utilisateurs: 160, projets: 18 },
  { name: 'Mar', utilisateurs: 180, projets: 20 },
  { name: 'Avr', utilisateurs: 220, projets: 22 },
  { name: 'Mai', utilisateurs: 270, projets: 25 },
  { name: 'Juin', utilisateurs: 310, projets: 30 },
  { name: 'Juil', utilisateurs: 370, projets: 32 },
  { name: 'Août', utilisateurs: 410, projets: 28 },
  { name: 'Sep', utilisateurs: 450, projets: 32 },
  { name: 'Oct', utilisateurs: 480, projets: 35 },
  { name: 'Nov', utilisateurs: 510, projets: 37 },
  { name: 'Déc', utilisateurs: 550, projets: 37 }
];

// Données pour le graphique de répartition des utilisateurs
export const userDistributionData = [
  { name: 'Développeurs', value: 45 },
  { name: 'Designers', value: 20 },
  { name: 'Managers', value: 15 },
  { name: 'Administrateurs', value: 10 },
  { name: 'Clients', value: 10 }
];

// Couleurs pour les graphiques
export const chartColors = {
  area: ['#0D47A1', '#7B1FA2', '#43A047'],
  pie: ['#0D47A1', '#7B1FA2', '#43A047', '#F57C00', '#E53935'],
  bar: ['#0D47A1', '#7B1FA2']
};

// Données pour les projets récents
export const projectsData = [
  {
    id: 1,
    title: "Plateforme d'Authentification",
    description: "Développement d'une solution d'authentification sécurisée multi-facteurs avec intégration OAuth2 et OpenID Connect.",
    progress: 75,
    daysLeft: 14,
    teamSize: 5,
    status: 'En cours'
  },
  {
    id: 2,
    title: "Dashboard Analytics",
    description: "Conception et implémentation d'un dashboard interactif pour la visualisation de données analytiques en temps réel.",
    progress: 100,
    daysLeft: 0,
    teamSize: 3,
    status: 'Terminé'
  },
  {
    id: 3,
    title: "Système de Notifications",
    description: "Développement d'un système de notifications en temps réel avec WebSockets pour alerter les utilisateurs des mises à jour importantes.",
    progress: 35,
    daysLeft: 28,
    teamSize: 4,
    status: 'En cours'
  },
  {
    id: 4,
    title: "Intégration API Payment",
    description: "Intégration de passerelles de paiement multiples pour la gestion des abonnements et transactions unitaires.",
    progress: 60,
    daysLeft: 5,
    teamSize: 2,
    status: 'En retard'
  }
];

// Données pour les utilisateurs récents
export const usersData = [
  {
    id: 1,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    name: 'Sophie Martin',
    email: 'sophie.martin@example.com',
    role: 'Administrateur',
    status: 'Active',
    lastLogin: "Aujourd'hui à 10:45"
  },
  {
    id: 2,
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    name: 'Thomas Dubois',
    email: 'thomas.dubois@example.com',
    role: 'Développeur',
    status: 'Active',
    lastLogin: "Aujourd'hui à 09:12"
  },
  {
    id: 3,
    avatar: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    name: 'Marie Laurent',
    email: 'marie.laurent@example.com',
    role: 'Designer',
    status: 'Inactif',
    lastLogin: 'Hier à 16:30'
  },
  {
    id: 4,
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    name: 'Lucas Bernard',
    email: 'lucas.bernard@example.com',
    role: 'Manager',
    status: 'Active',
    lastLogin: 'Aujourd'hui à 11:23'
  },
  {
    id: 5,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    name: 'Emma Petit',
    email: 'emma.petit@example.com',
    role: 'Développeur',
    status: 'En attente',
    lastLogin: '22/08/2025'
  },
  {
    id: 6,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    name: 'Hugo Moreau',
    email: 'hugo.moreau@example.com',
    role: 'Designer',
    status: 'Active',
    lastLogin: 'Hier à 09:45'
  }
];

// Données pour les activités récentes
export const activitiesData = [
  {
    id: 1,
    user: 'Sophie Martin',
    action: 'a ajouté un nouveau projet',
    target: 'Dashboard Analytics',
    time: 'Il y a 35 minutes',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: 2,
    user: 'Thomas Dubois',
    action: 'a commenté sur',
    target: 'Système de Notifications',
    time: 'Il y a 2 heures',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: 3,
    user: 'Marie Laurent',
    action: 'a mis à jour le statut de',
    target: 'Intégration API Payment',
    time: 'Hier à 15:30',
    avatar: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: 4,
    user: 'Lucas Bernard',
    action: 'a terminé une tâche sur',
    target: "Plateforme d'Authentification",
    time: 'Hier à 10:15',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  }
];

// Données pour le graphique de performance
export const performanceData = [
  {
    name: 'CPU',
    usage: 67,
    capacity: 100,
  },
  {
    name: 'RAM',
    usage: 82,
    capacity: 100,
  },
  {
    name: 'Stockage',
    usage: 43,
    capacity: 100,
  },
  {
    name: 'Réseau',
    usage: 35,
    capacity: 100,
  },
];

// Données pour la distribution des projets par statut
export const projectStatusData = [
  { name: 'En cours', value: 37 },
  { name: 'Terminés', value: 45 },
  { name: 'En pause', value: 8 },
  { name: 'En retard', value: 10 }
];
