import React from 'react';
import { motion } from 'framer-motion';
import { FiActivity } from 'react-icons/fi';

interface Activity {
  id: number;
  user: string;
  action: string;
  target: string;
  time: string;
  avatar: string;
}

interface ActivityFeedProps {
  activities: Activity[];
  delay?: number;
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities, delay = 0 }) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="p-6">
        <div className="flex items-center mb-6">
          <FiActivity className="text-blue-500 mr-2" size={20} />
          <h3 className="text-lg font-bold text-gray-800">Activités Récentes</h3>
        </div>

        <div className="space-y-5">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              className="flex items-start"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: delay + index * 0.1 }}
            >
              <div className="mr-4">
                <div className="relative">
                  <img 
                    src={activity.avatar} 
                    alt={activity.user} 
                    className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" 
                  />
                  <div className="absolute -right-1 -bottom-1 w-4 h-4 rounded-full bg-green-500 border-2 border-white"></div>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-medium text-gray-900">{activity.user}</span>{' '}
                  <span className="text-gray-600">{activity.action}</span>{' '}
                  <span className="font-medium text-gray-900">{activity.target}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div 
        className="bg-gray-50 px-6 py-3 border-t border-gray-100 text-center"
        whileHover={{ backgroundColor: '#f0f7ff' }}
      >
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
          Voir toutes les activités
        </button>
      </motion.div>
    </motion.div>
  );
};

export default ActivityFeed;
