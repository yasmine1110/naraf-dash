import React from 'react';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import PropTypes from 'prop-types';

const LeftSideBarToggle = ({ toggleSidebar, sidebarOpen }) => {
  return (
    <button
      type="button"
      onClick={toggleSidebar}
      className="navbar-toggle p-2 border-0 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      aria-label="Toggle sidebar"
      aria-expanded={sidebarOpen}
    >
      <IconifyIcon 
        icon={sidebarOpen ? "mdi:close" : "mdi:menu"} 
        className="w-6 h-6 text-gray-700 dark:text-gray-300"
      />
    </button>
  );
};

LeftSideBarToggle.propTypes = {
  toggleSidebar: PropTypes.func.isRequired,
  sidebarOpen: PropTypes.bool.isRequired
};

export default LeftSideBarToggle;