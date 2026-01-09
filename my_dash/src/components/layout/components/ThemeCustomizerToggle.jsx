import React, { useState } from 'react';
import IconifyIcon from '@/components/wrappers/IconifyIcon';

const ThemeCustomizerToggle = () => {
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [sidebarStyle, setSidebarStyle] = useState('default');
  const [primaryColor, setPrimaryColor] = useState('#3b82f6');

  const themes = [
    { id: 'light', name: 'Clair', icon: 'mdi:white-balance-sunny' },
    { id: 'dark', name: 'Sombre', icon: 'mdi:weather-night' },
    { id: 'auto', name: 'Auto', icon: 'mdi:theme-light-dark' }
  ];

  const sidebarStyles = [
    { id: 'default', name: 'Défaut' },
    { id: 'compact', name: 'Compact' },
    { id: 'icon', name: 'Icônes uniquement' }
  ];

  const colors = [
    { id: 'blue', value: '#3b82f6', name: 'Bleu' },
    { id: 'green', value: '#10b981', name: 'Vert' },
    { id: 'purple', value: '#8b5cf6', name: 'Violet' },
    { id: 'red', value: '#ef4444', name: 'Rouge' },
    { id: 'orange', value: '#f97316', name: 'Orange' },
    { id: 'pink', value: '#ec4899', name: 'Rose' }
  ];

  const applyTheme = (themeId) => {
    setTheme(themeId);
    document.documentElement.classList.remove('light', 'dark', 'auto');
    document.documentElement.classList.add(themeId);
  };

  const applyColor = (colorValue) => {
    setPrimaryColor(colorValue);
    document.documentElement.style.setProperty('--primary-color', colorValue);
  };

  const resetSettings = () => {
    applyTheme('light');
    setSidebarStyle('default');
    applyColor('#3b82f6');
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setCustomizerOpen(!customizerOpen)}
        className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition-colors"
        aria-label="Personnaliser le thème"
      >
        <IconifyIcon icon="mdi:palette" className="w-5 h-5" />
      </button>

      {customizerOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Personnalisation
              </h3>
              <button
                onClick={resetSettings}
                className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700"
              >
                Réinitialiser
              </button>
            </div>
          </div>

          <div className="p-4 space-y-6 max-h-96 overflow-y-auto">
            {/* Sélection du thème */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                Thème
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => applyTheme(t.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${
                      theme === t.id
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <IconifyIcon 
                      icon={t.icon} 
                      className={`w-6 h-6 mb-2 ${
                        theme === t.id 
                          ? 'text-primary-600 dark:text-primary-400' 
                          : 'text-gray-500 dark:text-gray-400'
                      }`}
                    />
                    <span className={`text-xs ${
                      theme === t.id 
                        ? 'text-primary-600 dark:text-primary-400 font-medium' 
                        : 'text-gray-600 dark:text-gray-400'
                    }`}>
                      {t.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Style de sidebar */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                Style de sidebar
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {sidebarStyles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSidebarStyle(style.id)}
                    className={`p-3 rounded-lg border-2 text-sm transition-all ${
                      sidebarStyle === style.id
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium'
                        : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300'
                    }`}
                  >
                    {style.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Couleur principale */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                Couleur principale
              </h4>
              <div className="grid grid-cols-6 gap-2">
                {colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => applyColor(color.value)}
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
                      primaryColor === color.value
                        ? 'border-gray-900 dark:border-white scale-110'
                        : 'border-gray-300 dark:border-gray-600 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.value }}
                    aria-label={`Choisir la couleur ${color.name}`}
                  />
                ))}
              </div>
            </div>

            {/* Options supplémentaires */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                Options
              </h4>
              <div className="space-y-2">
                <label className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Animation fluide
                  </span>
                  <div className="relative">
                    <input type="checkbox" className="sr-only" defaultChecked />
                    <div className="w-10 h-5 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                    <div className="dot absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition"></div>
                  </div>
                </label>
                
                <label className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Notifications sonores
                  </span>
                  <div className="relative">
                    <input type="checkbox" className="sr-only" />
                    <div className="w-10 h-5 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                    <div className="dot absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition"></div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setCustomizerOpen(false)}
              className="w-full py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Appliquer les modifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeCustomizerToggle;