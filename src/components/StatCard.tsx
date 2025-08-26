import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  percentage?: number;
  positive?: boolean;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon, 
  color, 
  percentage = 0, 
  positive = true,
  delay = 0
}) => {
  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg p-6 overflow-hidden relative`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-gray-600 font-medium mb-1 text-sm">{title}</h3>
          <div className="flex items-end">
            <span className="text-2xl font-bold text-gray-900">
              <CountUp end={value} duration={2.5} separator=" " />
            </span>
            {percentage > 0 && (
              <motion.span 
                className={`ml-2 text-xs font-medium ${positive ? 'text-green-500' : 'text-red-500'}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + 1 }}
              >
                {positive ? '+' : '-'}{percentage}%
              </motion.span>
            )}
          </div>
        </div>
        <div 
          className={`w-12 h-12 rounded-full flex items-center justify-center ${color}`}
        >
          {icon}
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="relative w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className={`absolute top-0 left-0 h-full ${color.replace('bg-', 'bg-opacity-20 bg-')}`}
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            transition={{ duration: 1.5, delay: delay + 0.5 }}
            viewport={{ once: true }}
          />
          <motion.div
            className={`absolute top-0 left-0 h-full ${color}`}
            initial={{ width: 0 }}
            whileInView={{ width: `${(value / 100) * 100}%` }}
            transition={{ duration: 1.5, delay: delay + 0.7 }}
            viewport={{ once: true }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
