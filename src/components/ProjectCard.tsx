import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiUsers, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

interface ProjectCardProps {
  id: number;
  title: string;
  description: string;
  progress: number;
  daysLeft: number;
  teamSize: number;
  status: 'En cours' | 'En retard' | 'Terminé' | 'En pause';
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  id,
  title,
  description,
  progress,
  daysLeft,
  teamSize,
  status,
  index
}) => {
  const getStatusColor = () => {
    switch(status) {
      case 'En cours': return 'bg-blue-100 text-blue-800';
      case 'En retard': return 'bg-red-100 text-red-800';
      case 'Terminé': return 'bg-green-100 text-green-800';
      case 'En pause': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = () => {
    switch(status) {
      case 'En cours': return <FiClock className="mr-1" />;
      case 'En retard': return <FiAlertCircle className="mr-1" />;
      case 'Terminé': return <FiCheckCircle className="mr-1" />;
      case 'En pause': return <FiClock className="mr-1" />;
      default: return null;
    }
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5, boxShadow: '0 12px 20px -10px rgba(0, 71, 171, 0.2)' }}
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor()}`}>
            {getStatusIcon()}
            {status}
          </span>
        </div>
        
        <p className="text-gray-600 mb-6 line-clamp-2">{description}</p>
        
        <div className="mb-4">
          <div className="flex justify-between mb-1 items-center">
            <span className="text-sm font-medium text-gray-700">Progression</span>
            <span className="text-sm font-medium text-gray-700">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div 
              className={`h-2 rounded-full ${progress >= 100 ? 'bg-green-500' : 'bg-blue-600'}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
              viewport={{ once: true }}
            />
          </div>
        </div>
        
        <div className="flex justify-between text-sm">
          <div className="flex items-center text-gray-600">
            <FiClock className="mr-1" />
            <span>{daysLeft} jours restants</span>
          </div>
          <div className="flex items-center text-gray-600">
            <FiUsers className="mr-1" />
            <span>{teamSize} membres</span>
          </div>
        </div>
      </div>
      
      <motion.div 
        className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex justify-between"
        whileHover={{ backgroundColor: '#f0f7ff' }}
      >
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">Voir les détails</button>
        <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">Modifier</button>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
