import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiRefreshCw, FiBell, FiGrid, FiList, FiCalendar } from 'react-icons/fi';

import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import UsersTable from '../components/UsersTable';
import ProjectCard from '../components/ProjectCard';
import ActivityFeed from '../components/ActivityFeed';

import { 
  statsData, 
  activityData, 
  userDistributionData, 
  chartColors, 
  projectsData, 
  usersData, 
  activitiesData,
  performanceData,
  projectStatusData
} from '../data/mockData';

const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Effet de chargement simulé
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
        duration: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header />
      
      <main className="flex-grow pt-20 pb-12">
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[80vh]">
            <motion.div
              animate={{
                rotate: 360
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <FiRefreshCw className="w-12 h-12 text-blue-600" />
            </motion.div>
          </div>
        ) : (
          <motion.div
            className="container mx-auto px-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* En-tête du dashboard */}
            <motion.div 
              className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center"
              variants={itemVariants}
            >
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Tableau de Bord</h1>
                <p className="text-gray-500 mt-1">Bienvenue ! Voici une vue d'ensemble de votre projet.</p>
              </div>
              <div className="mt-4 sm:mt-0 flex items-center space-x-3">
                <div className="bg-white rounded-lg shadow-sm flex p-1">
                  <button 
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => setViewMode('grid')}
                  >
                    <FiGrid className="inline-block mr-1" /> Grille
                  </button>
                  <button 
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => setViewMode('list')}
                  >
                    <FiList className="inline-block mr-1" /> Liste
                  </button>
                </div>
                <button className="bg-white p-2 rounded-md text-gray-600 hover:bg-gray-100 border border-gray-200">
                  <FiCalendar size={20} />
                </button>
                <button className="bg-white p-2 rounded-md text-gray-600 hover:bg-gray-100 border border-gray-200 relative">
                  <FiBell size={20} />
                  <span className="absolute -top-1 -right-1 bg-red-500 rounded-full w-2 h-2"></span>
                </button>
              </div>
            </motion.div>
            
            {/* Cartes statistiques */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statsData.map((stat, index) => (
                <StatCard
                  key={stat.id}
                  title={stat.title}
                  value={stat.value}
                  icon={<stat.icon size={20} className="text-white" />}
                  color={stat.color}
                  percentage={stat.percentage}
                  positive={stat.positive}
                  delay={0.1 * index}
                />
              ))}
            </div>
            
            {/* Graphiques */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <motion.div variants={itemVariants} className="lg:col-span-2">
                <ChartCard
                  title="Croissance sur 12 Mois"
                  subtitle="Utilisateurs et projets actifs"
                  type="area"
                  data={activityData}
                  colors={chartColors.area}
                  height={350}
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <ChartCard
                  title="Distribution des Utilisateurs"
                  subtitle="Répartition par rôle"
                  type="pie"
                  data={userDistributionData}
                  colors={chartColors.pie}
                  height={350}
                />
              </motion.div>
            </div>
            
            {/* Projets et Activités */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <motion.div variants={itemVariants} className="lg:col-span-2">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Projets Récents</h2>
                <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-6`}>
                  {projectsData.map((project, index) => (
                    <ProjectCard 
                      key={project.id} 
                      id={project.id}
                      title={project.title}
                      description={project.description}
                      progress={project.progress}
                      daysLeft={project.daysLeft}
                      teamSize={project.teamSize}
                      status={project.status as "En cours" | "En retard" | "Terminé" | "En pause"}
                      index={index}
                    />
                  ))}
                </div>
              </motion.div>
              <motion.div variants={itemVariants} className="space-y-6">
                <ActivityFeed activities={activitiesData} />
                <ChartCard
                  title="Statut des Projets"
                  subtitle="Distribution par état"
                  type="pie"
                  data={projectStatusData}
                  colors={chartColors.pie}
                  height={220}
                />
              </motion.div>
            </div>
            
            {/* Utilisateurs et Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div variants={itemVariants} className="lg:col-span-2">
                <UsersTable 
                  users={usersData.map(user => ({
                    ...user,
                    status: user.status as "Active" | "Inactif" | "En attente"
                  }))} 
                  title="Utilisateurs Actifs" 
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <ChartCard
                  title="Performance Système"
                  subtitle="Utilisation des ressources"
                  type="bar"
                  data={performanceData}
                  colors={chartColors.bar}
                  height={300}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
