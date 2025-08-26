import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiMoreVertical, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';

interface User {
  id: number;
  avatar: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactif' | 'En attente';
  lastLogin: string;
}

interface UsersTableProps {
  users: User[];
  title?: string;
  delay?: number;
}

const UsersTable: React.FC<UsersTableProps> = ({ users, title = "Utilisateurs Récents", delay = 0 }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<number | null>(null);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleDropdown = (userId: number) => {
    setSelectedUser(selectedUser === userId ? null : userId);
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <div className="p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-3 sm:mb-0">{title}</h3>
          <div className="relative w-full sm:w-auto">
            <input
              type="text"
              placeholder="Rechercher..."
              className="bg-gray-100 py-2 pl-10 pr-4 rounded-lg text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FiSearch className="absolute left-3 top-2.5 text-gray-400" size={18} />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="px-4 py-3">Utilisateur</th>
                <th className="px-4 py-3">Rôle</th>
                <th className="px-4 py-3 hidden sm:table-cell">Statut</th>
                <th className="px-4 py-3 hidden md:table-cell">Dernière Connexion</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map((user, index) => (
                <motion.tr 
                  key={user.id}
                  className="hover:bg-gray-50 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: delay + index * 0.1 }}
                  whileHover={{ backgroundColor: 'rgba(243, 244, 246, 0.7)' }}
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-blue-100 overflow-hidden mr-3">
                        {user.avatar ? (
                          <img 
                            src={user.avatar} 
                            alt={user.name} 
                            className="h-full w-full object-cover" 
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center bg-blue-500 text-white font-medium">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-medium text-sm text-gray-900">
                    {user.role}
                  </td>
                  <td className="px-4 py-4 hidden sm:table-cell">
                    <span className={`px-2 py-1 text-xs rounded-full inline-block ${
                      user.status === 'Active' ? 'bg-green-100 text-green-800' : 
                      user.status === 'Inactif' ? 'bg-gray-100 text-gray-800' : 
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500 hidden md:table-cell">
                    {user.lastLogin}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="relative">
                      <button 
                        onClick={() => toggleDropdown(user.id)}
                        className="text-gray-400 hover:text-gray-600 focus:outline-none p-1"
                      >
                        <FiMoreVertical />
                      </button>
                      {selectedUser === user.id && (
                        <motion.div 
                          className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-100"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="py-1">
                            {[
                              { icon: <FiEye />, text: 'Voir le profil' },
                              { icon: <FiEdit2 />, text: 'Modifier' },
                              { icon: <FiTrash2 />, text: 'Supprimer', danger: true }
                            ].map((action, i) => (
                              <button
                                key={i}
                                className={`block px-4 py-2 text-sm w-full text-left flex items-center space-x-2 ${
                                  action.danger ? 'text-red-600 hover:bg-red-50' : 'text-gray-700 hover:bg-gray-50'
                                }`}
                              >
                                {action.icon}
                                <span>{action.text}</span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {filteredUsers.length === 0 && (
        <div className="py-6 px-4 text-center text-gray-500">
          Aucun résultat trouvé pour "{searchTerm}".
        </div>
      )}
      
      <motion.div 
        className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex justify-between items-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: delay + 0.5 }}
        viewport={{ once: true }}
      >
        <span className="text-sm text-gray-500">Affichage de {filteredUsers.length} utilisateurs sur {users.length}</span>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 bg-white border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50">
            Précédent
          </button>
          <button className="px-3 py-1 bg-blue-600 border border-blue-600 rounded text-sm text-white hover:bg-blue-700">
            Suivant
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default UsersTable;
