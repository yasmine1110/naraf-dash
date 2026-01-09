import React, { useState, useEffect } from 'react';
import IconifyIcon from '@/components/wrappers/IconifyIcon';

const ThemeModeToggle = () => {
  const [theme, setTheme] = useState(() => {
    // Récupérer le thème depuis localStorage ou utiliser 'light' par défaut
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) return savedTheme;
      
      // Vérifier la préférence système
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    
    // Supprimer les classes existantes
    root.classList.remove('light', 'dark', 'auto');
    
    // Ajouter la classe du thème actuel
    root.classList.add(theme);
    
    // Sauvegarder dans localStorage
    localStorage.setItem('theme', theme);
    
    // Mettre à jour l'attribut data-theme
    root.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => {
      if (prevTheme === 'light') return 'dark';
      if (prevTheme === 'dark') return 'auto';
      return 'light';
    });
  };

  const getThemeIcon = () => {
    switch (theme) {
      case 'dark':
        return 'mdi:weather-night';
      case 'light':
        return 'mdi:white-balance-sunny';
      case 'auto':
        return 'mdi:theme-light-dark';
      default:
        return 'mdi:theme-light-dark';
    }
  };

  const getThemeLabel = () => {
    switch (theme) {
      case 'dark':
        return 'Mode sombre';
      case 'light':
        return 'Mode clair';
      case 'auto':
        return 'Mode auto';
      default:
        return 'Changer le thème';
    }
  };

  const getNextThemeLabel = () => {
    switch (theme) {
      case 'light':
        return 'Passer en mode sombre';
      case 'dark':
        return 'Passer en mode auto';
      case 'auto':
        return 'Passer en mode clair';
      default:
        return 'Changer le thème';
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition-colors group relative"
      aria-label={getNextThemeLabel()}
      title={getNextThemeLabel()}
    >
      <IconifyIcon 
        icon={getThemeIcon()} 
        className="w-5 h-5 transition-transform group-hover:rotate-45"
      />
      
      {/* Tooltip pour le mode actuel */}
      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {getThemeLabel()}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
      </div>
    </button>
  );
};

export default ThemeModeToggle;