import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden">
      {/* Sidebar fixe */}
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      
      {/* Contenu principal */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header fixe */}
        <Header sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
        
        {/* Contenu scrollable */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet /> {/* Contenu des routes */}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;