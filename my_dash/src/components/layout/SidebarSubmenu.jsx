import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import IconifyIcon from '@/components/wrappers/IconifyIcon';

const SidebarSubmenu = ({ submenu, isExpanded, onClick }) => {
  const location = useLocation();

  if (!isExpanded) return null;

  return (
    <div className="ml-4 pl-4 border-l border-gray-300 dark:border-gray-700 space-y-1">
      {submenu.map((subItem) => {
        const isActive = location.pathname === subItem.path;
        
        return (
          <Link
            key={subItem.path}
            to={subItem.path}
            onClick={onClick}
            className={`
              flex items-center justify-between p-2 pl-3 rounded-lg transition-all
              duration-200 hover:bg-gray-100 dark:hover:bg-gray-800
              ${isActive 
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' 
                : 'text-gray-600 dark:text-gray-400'
              }
            `}
          >
            <div className="flex items-center space-x-2">
              <IconifyIcon 
                icon="mdi:circle-small" 
                className="w-4 h-4 text-current"
              />
              <span>{subItem.title}</span>
            </div>
            {subItem.badge && (
              <span className="px-2 py-1 text-xs bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 rounded-full">
                {subItem.badge}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
};

export default SidebarSubmenu;