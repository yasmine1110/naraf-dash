import React from "react";
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate,
  Link  // <-- AJOUTEZ CET IMPORT
} from "react-router-dom";
import ReactDOM from "react-dom/client";
import { AuthProvider } from "./contexts/AuthContext";
import ClientsManagement from "./pages/admin/dashboard";
import AddClientForm from "./pages/admin/addclient"
import AgentManagement from "./pages/admin/users/index";
import Layout from "./components/layout/layout";
import AddAgentForm from "./pages/admin/users/add"
import PropertyManagement from "./pages/admin/propriete/index"
import AddPropriete from "./pages/admin/propriete/addpropriete"
import AddOwnerForm from "./pages/admin/proprio/add"
import PropertyOwnersManagement from "./pages/admin/proprio/index"
import AdminSettings from "./pages/admin/settings/security"
import PropertyListings from "./pages/visitor/dashboard"
import VisitorMessagesContent from './pages/visitor/message/index';
import PublishedAnnouncements from './pages/manager/annonce/index';
import AnnouncementsList from './pages/owner/index'
import AddAnnouncementForm from './pages/owner/annonces/add'
import Login from "./pages/Login";
import AssignAgentsForm from './pages/manager/annonce/assigne';
import OwnerProperties from './pages/owner/annonces/project'
import MessagesContent from './pages/agent/message/index'
import  Published from './pages/agent/annoucements'
import AgentApplicationForm from './pages/agent/requests'
// Page d'accueil simplifiée pour tester
const HomePage = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
    <div className="text-center max-w-lg">
      <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <span className="text-white text-3xl font-bold">IP</span>
      </div>
      
      <h1 className="text-4xl font-bold text-gray-900 mb-3">
        Immobilier Pro
      </h1>
      <p className="text-gray-600 mb-8 text-lg">
        Plateforme de gestion immobilière - Mode Test
      </p>
      
      <div className="space-y-4">
        <Link 
          to="/admin/dashboard" 
          className="block px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-lg"
        >
          🔥 TEST ADMIN - Dashboard Complet
        </Link>
        
        <div className="grid grid-cols-2 gap-3 mt-6">
          <Link 
            to="/login-test" 
            className="px-4 py-3 bg-white border border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            🔑 Page de Login
          </Link>
          <Link 
            to="/simple-test" 
            className="px-4 py-3 bg-white border border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            ⚡ Test Simple
          </Link>
        </div>
      </div>
      
      <div className="mt-10 p-4 bg-white rounded-xl border border-blue-200">
        <h3 className="font-bold text-gray-800 mb-2">Instructions de test :</h3>
        <ul className="text-sm text-gray-600 text-left space-y-1">
          <li>✅ Cliquez sur "TEST ADMIN" pour voir le dashboard complet</li>
          <li>✅ La sidebar et topbar devraient apparaître automatiquement</li>
          <li>✅ Vous êtes connecté en tant qu'admin par défaut</li>
          <li>✅ Vérifiez les notifications, recherche, profil utilisateur</li>
        </ul>
      </div>
    </div>
  </div>
);

// Page de test de login
const LoginTest = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
    <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
      <h2 className="text-2xl font-bold text-center mb-6">Test Login</h2>
      <div className="space-y-4">
        <Link 
          to="/admin/dashboard"  // <-- Utilisez Link au lieu de window.location
          className="block w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 text-center"
        >
          Se connecter en Admin
        </Link>
        <Link 
          to="/manager/dashboard"  // <-- Corrigé le chemin
          className="block w-full py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 text-center"
        >
          Se connecter en Manager
        </Link>
        <Link 
          to="/agent/dashboard"  // <-- Corrigé le chemin
          className="block w-full py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 text-center"
        >
          Se connecter en Agent
        </Link>
        <Link 
          to="/visitor/dashboard"  // <-- Corrigé le chemin
          className="block w-full py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 text-center"
        >
          Se connecter envisiteur
        </Link>
      </div>
    </div>
  </div>
);

// Page de test simple avec layout
const SimpleTest = () => (
  <div className="p-6">
    <div className="mb-8 bg-green-50 border border-green-200 rounded-xl p-4">
      <h2 className="text-lg font-bold text-green-800 mb-2">✅ Test Réussi !</h2>
      <p className="text-green-700">La sidebar et la topbar sont visibles et fonctionnelles.</p>
    </div>
    
    <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard Admin - Test Complet</h1>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {[
        { title: 'Utilisateurs', value: '1,248', color: 'blue', icon: '👥' },
        { title: 'Annonces', value: '456', color: 'green', icon: '🏠' },
        { title: 'Projets', value: '89', color: 'purple', icon: '🏗️' },
        { title: 'Revenus', value: '45,820€', color: 'yellow', icon: '💰' }
      ].map((stat, index) => (
        <div 
          key={index}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`text-2xl p-3 rounded-lg bg-${stat.color}-100 text-${stat.color}-600`}>
              {stat.icon}
            </div>
            <span className="text-sm bg-green-100 text-green-600 px-2 py-1 rounded-full">
              +12%
            </span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
          <div className="text-sm text-gray-500">{stat.title}</div>
        </div>
      ))}
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Vérification des composants</h3>
        <div className="space-y-3">
          {[
            '✅ Sidebar avec menu dynamique',
            '✅ Topbar avec recherche fonctionnelle',
            '✅ User profile avec déconnexion',
            '✅ Notifications',
            '✅ Layout responsive',
            '✅ Thème dark/light',
            '✅ Navigation entre pages'
          ].map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
        <div className="space-y-3">
          <button className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
            <span className="font-medium text-blue-700">➕ Créer une nouvelle annonce</span>
          </button>
          <button className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
            <span className="font-medium text-green-700">👥 Ajouter un utilisateur</span>
          </button>
          <button className="w-full text-left p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
            <span className="font-medium text-purple-700">📊 Générer un rapport</span>
          </button>
        </div>
      </div>
    </div>
  </div>
);

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Page d'accueil */}
          
          
          {/* Page de test de login */}
          <Route path="/" element={<Login />} />

          
          {/* Routes avec Layout (sidebar + topbar) */}
          <Route element={<Layout />}>
            <Route path="/simple-test" element={<SimpleTest />} />
            <Route path="/visitor/dashboard" element={<PropertyListings/>}/>
            <Route path="/admin/addclient" element={<AddClientForm/>}/>
            <Route path="/admin/dashboard" element={<ClientsManagement />} />
            {/* Corrigez les chemins pour qu'ils correspondent à votre Sidebar */}
            <Route path="/manager/dashboard" element={<div className="p-6">Dashboard Manager</div>} />
            <Route path="/agent/dashboard" element={<div className="p-6">Dashboard Agent</div>} />
            <Route path="/owner/dashboard" element={<div className="p-6">Dashboard Owner</div>} />
           
            
            
            {/* Routes admin spécifiques */}
            <Route path="/admin/proprio/add" element={<AddOwnerForm/>}/>
            <Route path="/admin/users/add" element={<AddAgentForm/>}/>
                   <Route path="/admin/proprio/index"  element={<PropertyOwnersManagement/>}/>
                   <Route  path="/admin/settings/security" element={<AdminSettings/> }/>
                   <Route path='/agent/message/index' element={<MessagesContent/>} />
                   <Route path ='/agent/annoucements' element={<Published/>}/>
                   <Route path='/agent/requests' element={<AgentApplicationForm/>} />
        <Route path="/admin/propriete/index"  element={<PropertyManagement/>}/>
         <Route path="/admin/propriete/addpropriete"  element={<AddPropriete/>}/>
            <Route path="/admin/announcements" element={<div className="p-6">Page Annonces Admin</div>} />
            <Route path="/admin/users/index" element={<AgentManagement />} />
            <Route path='/visitor/message/index' element ={<VisitorMessagesContent/>}/>
            <Route path ='/manager/annonce/index' element ={< PublishedAnnouncements />}/>
              <Route path ='/manager/annonce/assigne' element ={< AssignAgentsForm  />}/>
            <Route path="/admin/properties" element={<div className="p-6">Page Propriétés Admin</div>} />
            <Route path="/admin/settings" element={<div className="p-6">Page Paramètres Admin</div>} />
            <Route path='/owner/index'  element ={<AnnouncementsList/>}/>
            <Route path='/owner/annonces/add'  element ={<AddAnnouncementForm/>}/>
            <Route path='owner/annonces/project' element ={<OwnerProperties/>}/>
          </Route>
          
          {/* Route par défaut */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;