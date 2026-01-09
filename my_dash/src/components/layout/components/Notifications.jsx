import React, { useState, useEffect, useRef } from 'react';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { useAuth } from '@/contexts/AuthContext';

const Notifications = () => {
  const { user } = useAuth();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const dropdownRef = useRef(null);

  useEffect(() => {
    // Simuler le chargement des notifications
    const mockNotifications = getMockNotifications(user?.role);
    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications.filter(n => n.unread).length);
  }, [user?.role]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getMockNotifications = (role) => {
    const baseNotifications = [
      {
        id: 1,
        title: 'Nouveau message',
        message: 'Vous avez reçu un nouveau message d\'un client',
        time: '5 min',
        type: 'message',
        unread: true,
        icon: 'mdi:message-text'
      },
      {
        id: 2,
        title: 'Annonce approuvée',
        message: 'Votre annonce a été approuvée et publiée',
        time: '1h',
        type: 'announcement',
        unread: true,
        icon: 'mdi:check-circle'
      },
      {
        id: 3,
        title: 'Rappel de rendez-vous',
        message: 'Vous avez un rendez-vous demain à 15h',
        time: '2h',
        type: 'calendar',
        unread: false,
        icon: 'mdi:calendar'
      },
      {
        id: 4,
        title: 'Mise à jour système',
        message: 'Nouvelle mise à jour disponible',
        time: '1j',
        type: 'system',
        unread: false,
        icon: 'mdi:update'
      }
    ];

    // Ajouter des notifications spécifiques au rôle
    if (role === 'admin') {
      baseNotifications.push({
        id: 5,
        title: 'Nouvel utilisateur inscrit',
        message: 'Un nouvel agent s\'est inscrit sur la plateforme',
        time: '30 min',
        type: 'user',
        unread: true,
        icon: 'mdi:account-plus'
      });
    }

    if (role === 'manager') {
      baseNotifications.push({
        id: 6,
        title: 'Annonce à valider',
        message: '5 nouvelles annonces en attente de validation',
        time: '15 min',
        type: 'warning',
        unread: true,
        icon: 'mdi:alert-circle'
      });
    }

    return baseNotifications;
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, unread: false } : notif
    ));
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, unread: false })));
    setUnreadCount(0);
  };

  const getNotificationIconColor = (type) => {
    const colors = {
      message: 'text-blue-500 bg-blue-100 dark:bg-blue-900',
      announcement: 'text-green-500 bg-green-100 dark:bg-green-900',
      calendar: 'text-purple-500 bg-purple-100 dark:bg-purple-900',
      system: 'text-gray-500 bg-gray-100 dark:bg-gray-700',
      user: 'text-orange-500 bg-orange-100 dark:bg-orange-900',
      warning: 'text-red-500 bg-red-100 dark:bg-red-900'
    };
    return colors[type] || colors.system;
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setNotificationsOpen(!notificationsOpen)}
        className="relative p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition-colors"
        aria-label="Notifications"
      >
        <IconifyIcon icon="mdi:bell" className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {notificationsOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          {/* En-tête */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Notifications
              </h3>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700"
                  >
                    Tout marquer comme lu
                  </button>
                )}
                <button className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
                  <IconifyIcon icon="mdi:cog" className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Liste des notifications */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                      notification.unread ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getNotificationIconColor(notification.type)}`}>
                        <IconifyIcon icon={notification.icon} className="w-5 h-5" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                            {notification.title}
                          </h4>
                          {notification.unread && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="text-xs text-gray-500 hover:text-gray-700"
                            >
                              Marquer comme lu
                            </button>
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                          {notification.message}
                        </p>
                        
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-gray-500">
                            Il y a {notification.time}
                          </span>
                          <div className="flex items-center space-x-2">
                            <button className="text-xs text-primary-600 hover:text-primary-700">
                              Voir
                            </button>
                            <button className="text-xs text-gray-500 hover:text-gray-700">
                              Ignorer
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <IconifyIcon 
                    icon="mdi:bell-off" 
                    className="w-8 h-8 text-gray-400"
                  />
                </div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Aucune notification
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Vous êtes à jour !
                </p>
              </div>
            )}
          </div>

          {/* Pied de page */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <a
              href="/notifications"
              className="block text-center text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 font-medium"
            >
              Voir toutes les notifications
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;