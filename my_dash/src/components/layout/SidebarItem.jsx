import React from 'react';
import { Link } from 'react-router-dom';

const SidebarItem = ({ item, isActive, onClick, isExpanded, onToggle }) => {
  const { title, icon, path, submenu, badge } = item;

  if (submenu) {
    return (
      <div className="mb-1">
        <button
          onClick={onToggle}
          className={`
            flex items-center justify-between w-full p-3 rounded-lg 
            transition-colors hover:bg-gray-100 dark:hover:bg-gray-700
            ${isActive 
              ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' 
              : 'text-gray-700 dark:text-gray-300'
            }
          `}
        >
          <div className="flex items-center space-x-3">
            <span className="text-lg">{icon}</span>
            <span className="font-medium">{title}</span>
          </div>
          <div className="flex items-center space-x-2">
            {badge && (
              <span className="px-2 py-1 text-xs bg-red-100 text-red-600 rounded-full">
                {badge}
              </span>
            )}
            <span>{isExpanded ? '▲' : '▼'}</span>
          </div>
        </button>
      </div>
    );
  }

  return (
    <Link
      to={path}
      onClick={onClick}
      className={`
        flex items-center justify-between p-3 rounded-lg transition-colors
        hover:bg-gray-100 dark:hover:bg-gray-700
        ${isActive 
          ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' 
          : 'text-gray-700 dark:text-gray-300'
        }
      `}
    >
      <div className="flex items-center space-x-3">
        <span className="text-lg">{icon}</span>
        <span className="font-medium">{title}</span>
      </div>
      {badge && (
        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
          {badge}
        </span>
      )}
    </Link>
  );
};

export default SidebarItem; // Export par défaut