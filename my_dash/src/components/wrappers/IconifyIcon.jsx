// src/components/wrappers/IconifyIcon.jsx
import React from 'react';

/**
 * Composant simple pour afficher des icônes textuelles
 * En production, vous pouvez utiliser une vraie librairie d'icônes
 */
const IconifyIcon = ({ icon, className = '', ...props }) => {
  // Convertir les icônes Iconify en emojis/textes simples
  const iconMap = {
    // Icônes de menu
    'mdi:menu': '☰',
    'mdi:close': '✕',
    'mdi:chevron-up': '↑',
    'mdi:chevron-down': '↓',
    'mdi:chevron-left': '←',
    'mdi:chevron-right': '→',
    
    // Icônes d'actions
    'mdi:search': '🔍',
    'mdi:bell': '🔔',
    'mdi:bell-off': '🔕',
    'mdi:logout': '🚪',
    'mdi:cog': '⚙️',
    'mdi:palette': '🎨',
    'mdi:fullscreen': '⛶',
    'mdi:fullscreen-exit': '⛶',
    'mdi:account': '👤',
    'mdi:account-group': '👥',
    'mdi:account-plus': '👤+',
    'mdi:shield-check': '✓',
    'mdi:help-circle': '❓',
    'mdi:shield-account': '🛡️',
    
    // Icônes de dashboard
    'mdi:view-dashboard': '📊',
    'mdi:home': '🏠',
    'mdi:office-building': '🏢',
    'mdi:clipboard-list': '📋',
    'mdi:account-tie': '👔',
    'mdi:message-text': '💬',
    'mdi:message': '💬',
    'mdi:calendar': '📅',
    'mdi:calendar-check': '✓',
    'mdi:home-city': '🏘️',
    'mdi:plus-circle': '➕',
    'mdi:email': '📧',
    'mdi:file-document': '📄',
    'mdi:magnify': '🔍',
    'mdi:heart': '❤️',
    
    // Icônes de statut
    'mdi:check-circle': '✓',
    'mdi:alert-circle': '⚠️',
    'mdi:update': '🔄',
    'mdi:plus': '+',
    'mdi:filter': '🔧',
    
    // Icônes de thème
    'mdi:white-balance-sunny': '☀️',
    'mdi:weather-night': '🌙',
    'mdi:theme-light-dark': '🌓',
    
    // Icônes matérielles
    'ri:search-line': '🔍',
    'mdi:chart-bar': '📊',
    'mdi:cash-multiple': '💰',
    'mdi:cash': '💰',
    'mdi:eye': '👁️',
    'mdi:chart-box': '📈',
    'mdi:circle-small': '•',
    'mdi:plus': '+',
    'mdi:filter': '🔧',
  };

  const displayIcon = iconMap[icon] || '📄';
  
  return (
    <span className={className} {...props}>
      {displayIcon}
    </span>
  );
};

export default IconifyIcon;