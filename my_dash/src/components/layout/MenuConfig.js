// Configuration des menus avec icônes Iconify

const getMenuItems = (role) => {
  const baseItems = {
    dashboard: {
      title: 'Tableau de bord',
      icon: 'mdi:view-dashboard',
      path: `/${role}/dashboard`,
    }
  };

  const roleMenus = {
    admin: [
      baseItems.dashboard,
      {
        title: 'Utilisateurs',
        icon: 'mdi:account-group',
        path: '/admin/users',
        badge: '12',
        submenu: [
          { title: 'Tous les utilisateurs', path: '/admin/users/all', badge: '150' },
          { title: 'Agents', path: '/admin/users/agents', badge: '45' },
          { title: 'Propriétaires', path: '/admin/users/owners', badge: '68' },
          { title: 'Demandes d\'inscription', path: '/admin/users/pending', badge: '14' }
        ]
      },
      {
        title: 'Annonces',
        icon: 'mdi:home',
        path: '/admin/announcements',
        badge: '24',
        submenu: [
          { title: 'Toutes les annonces', path: '/admin/announcements/all' },
          { title: 'À valider', path: '/admin/announcements/pending', badge: '8' },
          { title: 'Publiées', path: '/admin/announcements/published' }
        ]
      },
      {
        title: 'Projets',
        icon: 'mdi:office-building',
        path: '/admin/projects',
        submenu: [
          { title: 'Construction', path: '/admin/projects/construction' },
          { title: 'Investissement', path: '/admin/projects/investment' }
        ]
      },
      {
        title: 'Transactions',
        icon: 'mdi:cash-multiple',
        path: '/admin/transactions'
      },
      {
        title: 'Rapports',
        icon: 'mdi:chart-bar',
        path: '/admin/reports'
      },
      {
        title: 'Paramètres',
        icon: 'mdi:cog',
        path: '/admin/settings',
        submenu: [
          { title: 'Général', path: '/admin/settings/general' },
          { title: 'Sécurité', path: '/admin/settings/security' }
        ]
      }
    ],

    manager: [
      baseItems.dashboard,
      {
        title: 'Annonces',
        icon: 'mdi:clipboard-list',
        path: '/manager/announcements',
        badge: '18',
        submenu: [
          { title: 'À assigner', path: '/manager/announcements/to-assign', badge: '5' },
          { title: 'À valider', path: '/manager/announcements/to-validate', badge: '8' }
        ]
      },
      {
        title: 'Agents',
        icon: 'mdi:account-tie',
        path: '/manager/agents'
      },
      {
        title: 'Messages',
        icon: 'mdi:message-text',
        path: '/manager/messages',
        badge: '12'
      },
      {
        title: 'Calendrier',
        icon: 'mdi:calendar',
        path: '/manager/calendar'
      }
    ],

    agent: [
      baseItems.dashboard,
      {
        title: 'Mes Annonces',
        icon: 'mdi:home',
        path: '/agent/announcements',
        badge: '6',
        submenu: [
          { title: 'À traiter', path: '/agent/announcements/pending', badge: '3' },
          { title: 'Actives', path: '/agent/announcements/active' }
        ]
      },
      {
        title: 'Clients',
        icon: 'mdi:account-group',
        path: '/agent/clients'
      },
      {
        title: 'Messages',
        icon: 'mdi:message',
        path: '/agent/messages',
        badge: '5'
      },
      {
        title: 'Visites',
        icon: 'mdi:calendar-check',
        path: '/agent/visits'
      },
      {
        title: 'Commissions',
        icon: 'mdi:cash',
        path: '/agent/commissions'
      }
    ],

    owner: [
      baseItems.dashboard,
      {
        title: 'Mes Biens',
        icon: 'mdi:home-city',
        path: '/owner/properties'
      },
      {
        title: 'Nouvelle Annonce',
        icon: 'mdi:plus-circle',
        path: '/owner/announcements/new',
        highlight: true
      },
      {
        title: 'Demandes',
        icon: 'mdi:email',
        path: '/owner/requests',
        badge: '3'
      },
      {
        title: 'Documents',
        icon: 'mdi:file-document',
        path: '/owner/documents'
      }
    ],

    visitor: [
      baseItems.dashboard,
      {
        title: 'Recherche',
        icon: 'mdi:magnify',
        path: '/visitor/search'
      },
      {
        title: 'Favoris',
        icon: 'mdi:heart',
        path: '/visitor/favorites',
        badge: '5'
      },
      {
        title: 'Messages',
        icon: 'mdi:message',
        path: '/visitor/messages'
      },
      {
        title: 'Projets',
        icon: 'mdi:office-building',
        path: '/visitor/projects'
      }
    ]
  };

  return roleMenus[role] || [];
};