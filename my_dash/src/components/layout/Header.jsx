import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  Menu,
  Search,
  Bell,
  HelpCircle,
  User,
  Sun,
  Moon, Settings
} from 'lucide-react';

const Header = ({ sidebarOpen, toggleSidebar }) => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  const getRoleLabel = () => {
    switch(user?.role) {
      case 'admin': return 'Espace Administrateur';
      case 'manager': return 'Espace Manager';
      case 'agent': return 'Espace Agent';
      case 'owner': return 'Espace Propriétaire';
      case 'visitor': return 'Espace Visiteur';
      default: return 'Tableau de bord';
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Recherche:', searchQuery);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2632] px-4 sm:px-6 lg:px-8 py-3 lg:py-4 shrink-0 z-20 sticky top-0">
      <div className="flex items-center gap-3 lg:gap-6">
        {/* Mobile Menu Button */}
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>

        {/* Branding for mobile */}
        <div className="lg:hidden flex items-center gap-2">
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-lg size-8"
            style={{ 
              backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDd2zKLDwngC2C_MEk94-lq6Bd9yELSAtqavjubTE5_c5UA0liBHHfsL0i8oK9lA20YqYsypORqIvT63deHb5h2H5RU9i-AmKXbs-D0XL4uVZ7dA0hG4nexaWW6KqKWeIsdxSpQ0n5Fnym075TO_dYq9Fp8Vd-xY5cTtdjZwuM9v9itKxGx1st5D6FYQa4kiciDOyTbPH9W_F5iE17HGWPAdAnXDr15-KDO8wPcjAGVdJIDIKVzXzlGiegIlxJh1Ndf-lNsmfFKPaE")'
            }}
          />
          <span className="text-slate-900 dark:text-white text-sm font-bold">
            RealEstateOS
          </span>
        </div>

        {/* Greeting */}
        <div className="hidden sm:flex flex-col">
          <h2 className="text-slate-900 dark:text-white text-lg sm:text-xl font-bold leading-tight tracking-tight">
            {getGreeting()}, {user?.name?.split(' ')[0] || 'Utilisateur'} 👋
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
            Bienvenue sur votre {getRoleLabel()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 lg:gap-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors hidden sm:block"
          title={darkMode ? 'Mode clair' : 'Mode sombre'}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:block flex-1 max-w-md">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border border-transparent rounded-lg text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
              placeholder="Rechercher des biens, clients..."
            />
          </div>
        </form>

        {/* Mobile Search Button */}
        <button className="md:hidden p-2 text-slate-500 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
          <Search size={20} />
        </button>

        {/* Actions */}
        <div className="flex items-center gap-1 border-l border-slate-200 dark:border-slate-700 pl-3 lg:pl-4">
          {/* Notifications */}
          <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-[#1a2632]"></span>
          </button>

          {/* Help */}
          <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors hidden sm:block"
            title="Aide"
          >
            <HelpCircle size={20} />
          </button>

          {/* User Profile */}
          <div className="relative group ml-1">
            <div 
              className="bg-center bg-no-repeat bg-cover rounded-full size-8 sm:size-9 ring-2 ring-slate-100 dark:ring-slate-700 cursor-pointer transition-transform hover:scale-105"
              style={{ 
                backgroundImage: user?.avatar 
                  ? `url(${user.avatar})`
                  : 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCaXfVkUn8ASylGsB6Yr5u48W7zvNka6lG8h0fQ7XY8Fwz9io6CHUYNrwGvREIxvgOqS8646Q98i7k29Z_28QbW0h7m8kgYg6So_zymLqCK1Q4aK-XCGqVTGbyK-xbNnjLGrlt9yI8_arSK9_TbsP9ZnKVwb4gVze3vRLYGvaykkcVkyhTKhidvcK3EocV_M_IBP4cmQ3svTJQF7MkhNT5Up4VamHLx4T0n8hshsrD1aLKOk-ltYSTaCycs9kASUlmiFddyBU9tFm0")'
              }}
              onClick={() => window.location.href = '/profile'}
            />
            
            {/* Profile Tooltip */}
            <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700">
                <p className="font-medium text-slate-900 dark:text-white text-sm">
                  {user?.name || 'Utilisateur'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                  {user?.role || 'Utilisateur'}
                </p>
              </div>
              <div className="py-1">
                <button 
                  onClick={() => window.location.href = '/profile'}
                  className="w-full text-left px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors flex items-center gap-2"
                >
                  <User size={16} />
                  Mon profil
                </button>
                <button 
                  onClick={() => window.location.href = '/settings'}
                  className="w-full text-left px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors flex items-center gap-2"
                >
                  <Settings size={16} />
                  Paramètres
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;