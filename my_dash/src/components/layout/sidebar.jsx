import React, { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  Home, 
  Building, 
  DollarSign, 
  MessageSquare, 
  Search,
  ClipboardList,
  UserCheck,
  LogOut,
  PlusCircle,
  Bell,
  Eye
} from "lucide-react";

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!user) return null;

  const roleBasePath = {
    admin: "/admin",
    manager: "/manager",
    agent: "/agent",
    owner: "/owner",
    visitor: "/visitor",
  };
  const currentRoleBase = roleBasePath[user.role];
  if (!location.pathname.startsWith(currentRoleBase)) return null;

  // Définir toutes les icônes disponibles
  const iconComponents = {
    LayoutDashboard,
    Users,
    Home,
    Building,
    DollarSign,
    MessageSquare,
    Search,
    ClipboardList,
    UserCheck,
    PlusCircle,
    Bell,
    Eye
  };

  const menuItems = {
    admin: [
      { title: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
      { title: "Agents", path: "/admin/users/index", icon: Users },
      { title: "Propriétés", path: "/admin/propriete/index", icon: Home },
      { title: "Propriétaire", path: "/admin/proprio/index", icon: Building },
      { title: "Parametre", path: "/admin/settings/security", icon: Building },
    ],
    manager: [
      { title: "Annonce", path: "/manager/annonce/index", icon: LayoutDashboard },
      { title: "Assigner", path: "/manager/annonce/assigne", icon: ClipboardList }
    ],
    agent: [
      { title: "Dashboard", path: "/agent/dashboard", icon: LayoutDashboard },
      { title: "Messages", path: "/agent/message/index", icon: MessageSquare },
       { title: "Demandes", path: "/agent/requests", icon: Bell, badge: '3' },
      { title: "Mes Annonces", path: "/agent/annoucements", icon: Home }
    ],
    owner: [
      { title: "Dashboard", path: "/owner/index", icon: LayoutDashboard },
      { title: "Nouvelle Annonce", path: "/owner/annonces/add", icon: PlusCircle },
     
      { title: "Mes Propriétés", path: "/owner/annonces/project", icon: Home }
    ],
    visitor: [
      { title: "Dashboard", path: "/visitor/dashboard", icon: LayoutDashboard },
      { title: "Messages", path: "/visitor/message/index", icon: MessageSquare },
      { title: "Recherche", path: "/visitor/search/index", icon: Search },
      { title: "Favoris", path: "/visitor/favorites", icon: Eye }
    ],
  };

  const renderItem = (item, index) => {
    const isActive = location.pathname === item.path;
    const Icon = item.icon;
    
    return (
      <Link
        key={index}
        to={item.path}
        onClick={isMobile ? onClose : undefined}
        className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
          isActive
            ? 'bg-primary/10 text-primary dark:bg-primary/20' 
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
        }`}
      >
        <div className="flex items-center gap-3">
          <Icon 
            size={20} 
            className={isActive ? "text-primary" : ""}
          />
          <div className={`text-sm leading-normal ${
            isActive ? 'font-semibold' : 'font-medium'
          }`}>
            {item.title}
          </div>
        </div>
        {item.badge && (
          <div className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {item.badge}
          </div>
        )}
      </Link>
    );
  };

  return (
    <>
      {isOpen && isMobile && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside 
        className={`
          fixed lg:static top-0 left-0 h-screen w-72 bg-white dark:bg-[#1a2632] 
          border-r border-slate-200 dark:border-slate-800 z-50
          flex flex-col
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        <div className="flex flex-col justify-between h-full p-4">
          <div className="flex flex-col gap-6">
            <div className="flex gap-3 items-center px-2">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-10 shadow-sm"
                style={{ 
                  backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDd2zKLDwngC2C_MEk94-lq6Bd9yELSAtqavjubTE5_c5UA0liBHHfsL0i8oK9lA20YqYsypORqIvT63deHb5h2H5RU9i-AmKXbs-D0XL4uVZ7dA0hG4nexaWW6KqKWeIsdxSpQ0n5Fnym075TO_dYq9Fp8Vd-xY5cTtdjZwuM9v9itKxGx1st5D6FYQa4kiciDOyTbPH9W_F5iE17HGWPAdAnXDr15-KDO8wPcjAGVdJIDIKVzXzlGiegIlxJh1Ndf-lNsmfFKPaE")'
                }}
              />
              <div className="flex flex-col">
                <h1 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">
                  RealEstateOS
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">
                  {user.role === 'admin' ? 'Espace Admin' : 
                   user.role === 'manager' ? 'Espace Manager' :
                   user.role === 'agent' ? 'Espace Agent' :
                   user.role === 'owner' ? 'Espace Propriétaire' :
                   user.role === 'visitor' ? 'Espace Visiteur' : 'Espace Utilisateur'}
                </p>
              </div>
            </div>

            <nav className="flex flex-col gap-2">
              {(menuItems[user.role] || []).map(renderItem)}
            </nav>
          </div>

          <button
            onClick={logout}
            className="flex w-full items-center justify-start gap-3 rounded-lg p-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <LogOut size={20} />
            <div className="text-sm font-medium leading-normal">Déconnexion</div>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;