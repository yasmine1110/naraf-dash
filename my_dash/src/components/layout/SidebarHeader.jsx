import React from 'react';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { useAuth } from '@/contexts/AuthContext';

const SidebarHeader = ({ isMobile, onClose }) => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="px-6 py-4 border-b border-sidebar-border dark:border-sidebar-border-dark">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-semibold">
            {user.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
              {user.name || 'Utilisateur'}
            </p>
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-0.5 text-xs rounded-full ${getRoleBadgeColor(user.role)}`}>
                {getRoleLabel(user.role)}
              </span>
              {user.isPremium && (
                <span className="px-2 py-0.5 text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-full">
                  Premium
                </span>
              )}
            </div>
          </div>
        </div>
        
        {isMobile && (
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <IconifyIcon icon="mdi:close" className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Quick stats selon le rôle */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {getQuickStats(user.role).map((stat, index) => (
          <div key={index} className="bg-gray-50 dark:bg-gray-800 p-2 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
            <div className="flex items-center justify-between mt-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{stat.value}</p>
              {stat.change && (
                <span className={`text-xs ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                  {stat.trend === 'up' ? '↗' : '↘'} {stat.change}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Helper functions
const getRoleBadgeColor = (role) => {
  const colors = {
    admin: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    manager: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    agent: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    owner: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
  };
  return colors[role] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
};

const getRoleLabel = (role) => {
  const labels = {
    admin: 'Admin',
    manager: 'Gestionnaire',
    agent: 'Agent',
    owner: 'Propriétaire'
  };
  return labels[role] || 'Utilisateur';
};

const getQuickStats = (role) => {
  const stats = {
    admin: [
      { label: 'Utilisateurs', value: '1.2k', change: '+12%', trend: 'up' },
      { label: 'Annonces', value: '456', change: '+5%', trend: 'up' }
    ],
    manager: [
      { label: 'À assigner', value: '12', change: '+3', trend: 'up' },
      { label: 'Agents', value: '24', change: '+2', trend: 'up' }
    ],
    agent: [
      { label: 'Messages', value: '15', change: '+3', trend: 'up' },
      { label: 'Ventes', value: '8', change: '+1', trend: 'up' }
    ],
    owner: [
      { label: 'Annonces', value: '5', change: '+1', trend: 'up' },
      { label: 'Vues', value: '1.2k', change: '+25%', trend: 'up' }
    ]
  };
  
  return stats[role] || [
    { label: 'Activité', value: 'Nouveau' },
    { label: 'Messages', value: '3', change: '+3', trend: 'up' }
  ];
};

export default SidebarHeader;