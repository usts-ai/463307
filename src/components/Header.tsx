import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiBell, FiUser, FiSettings, FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0D47A1] shadow-lg' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div 
            className="text-white font-bold text-2xl"
            whileHover={{ scale: 1.05 }}
          >
            TechDash
          </motion.div>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <motion.nav className="flex space-x-6">
            {["Tableau de bord", "Projets", "Utilisateurs", "Rapports"].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="text-white hover:text-blue-200 font-medium text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 * index }}
              >
                {item}
              </motion.a>
            ))}
          </motion.nav>

          <div className="flex items-center space-x-4">
            <motion.button
              className="text-white p-2 rounded-full hover:bg-blue-800"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiBell size={20} />
              <span className="absolute top-2 right-2 bg-red-500 rounded-full w-2 h-2"></span>
            </motion.button>
            
            <motion.div
              className="flex items-center space-x-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-8 h-8 rounded-full bg-blue-300 flex items-center justify-center">
                <FiUser className="text-blue-800" />
              </div>
              <span className="text-white font-medium">Admin</span>
            </motion.div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white p-2"
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          className="md:hidden bg-[#0D47A1] shadow-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-3">
            <nav className="flex flex-col space-y-4 pb-4">
              {["Tableau de bord", "Projets", "Utilisateurs", "Rapports"].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-white hover:text-blue-200 font-medium text-base py-2"
                >
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex items-center justify-between py-4 border-t border-blue-800">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-300 flex items-center justify-center">
                  <FiUser className="text-blue-800" />
                </div>
                <span className="text-white font-medium">Admin</span>
              </div>
              <div className="flex items-center space-x-4">
                <button className="text-white p-2 rounded-full hover:bg-blue-800">
                  <FiBell size={20} />
                </button>
                <button className="text-white p-2 rounded-full hover:bg-blue-800">
                  <FiSettings size={20} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
