import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { useAuth } from '@/contexts/AuthContext';

const ProfileDropdown = () => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getRoleBadge = (role) => {
    const badges = {
      admin: { text: 'Admin', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
      manager: { text: 'Gestionnaire', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
      agent: { text: 'Agent', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
      owner: { text: 'Propriétaire', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' },
      visitor: { text: 'Visiteur', color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200' }
    };
    return badges[role] || badges.visitor;
  };

  const menuItems = [
    { icon: "mdi:account", label: "Mon Profil", path: "/profile" },
    { icon: "mdi:cog", label: "Paramètres", path: "/settings" },
    { icon: "mdi:bell", label: "Notifications", path: "/notifications", badge: 3 },
    { icon: "mdi:help-circle", label: "Centre d'aide", path: "/help" },
    { icon: "mdi:shield-account", label: "Sécurité", path: "/security" }
  ];

  const badge = getRoleBadge(user?.role);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        aria-label="Menu utilisateur"
        aria-expanded={dropdownOpen}
      >
        <div className="relative">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-semibold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${badge.color} flex items-center justify-center`}>
            <span className="text-[8px] font-bold">{badge.text.charAt(0)}</span>
          </span>
        </div>
        
        <div className="hidden md:block text-left">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {user?.name || 'Utilisateur'}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {user?.email || 'email@example.com'}
          </p>
        </div>
        
        <IconifyIcon 
          icon={dropdownOpen ? "mdi:chevron-up" : "mdi:chevron-down"} 
          className="w-5 h-5 text-gray-500 dark:text-gray-400"
        />
      </button>

      {dropdownOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          {/* Header du dropdown */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-xl font-semibold">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{user?.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
                <div className="flex items-center mt-1">
                  <span className={`px-2 py-1 text-xs rounded-full ${badge.color}`}>
                    {badge.text}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Menu items */}
          <div className="p-2">
            {menuItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                onClick={() => setDropdownOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <IconifyIcon 
                    icon={item.icon} 
                    className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-primary-500"
                  />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-1 text-xs bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Footer du dropdown */}
          <div className="p-2 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => {
                logout();
                setDropdownOpen(false);
              }}
              className="w-full flex items-center justify-center space-x-2 px-3 py-2.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <IconifyIcon icon="mdi:logout" className="w-5 h-5" />
              <span className="font-medium">Déconnexion</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;