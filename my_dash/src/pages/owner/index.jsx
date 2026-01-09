import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Search, 
  Filter, 
  Home, 
  DollarSign, 
  MapPin, 
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  MoreVertical,
  Tag
} from 'lucide-react';

const AnnouncementsList = () => {
  // État pour les annonces
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "Villa moderne avec piscine",
      type: "vente",
      price: "850,000",
      location: "Beverly Hills, CA",
      status: "validated",
      date: "2024-01-15",
      views: 124,
      images: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811"],
      description: "Magnifique villa moderne avec piscine à débordement..."
    },
    {
      id: 2,
      title: "Appartement centre-ville",
      type: "location",
      price: "1,200/mois",
      location: "Manhattan, NY",
      status: "pending",
      date: "2024-01-16",
      views: 89,
      images: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00"],
      description: "Appartement lumineux au cœur de Manhattan..."
    },
    {
      id: 3,
      title: "Maison de campagne",
      type: "vente",
      price: "450,000",
      location: "Normandie, FR",
      status: "rejected",
      date: "2024-01-14",
      views: 56,
      images: ["https://images.unsplash.com/photo-1518780664697-55e3ad937233"],
      description: "Charmante maison de campagne rénovée..."
    },
    {
      id: 4,
      title: "Studio étudiant",
      type: "location",
      price: "600/mois",
      location: "Paris 5ème",
      status: "validated",
      date: "2024-01-13",
      views: 210,
      images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"],
      description: "Studio meublé à proximité des universités..."
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedAnnouncements, setSelectedAnnouncements] = useState([]);

  // Filtrer les annonces
  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesSearch = 
      announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === 'all' || announcement.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || announcement.status === statusFilter;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Gestion de la sélection
  const toggleSelectAll = () => {
    if (selectedAnnouncements.length === filteredAnnouncements.length) {
      setSelectedAnnouncements([]);
    } else {
      setSelectedAnnouncements(filteredAnnouncements.map(a => a.id));
    }
  };

  const toggleSelectAnnouncement = (id) => {
    setSelectedAnnouncements(prev => 
      prev.includes(id) 
        ? prev.filter(announcementId => announcementId !== id)
        : [...prev, id]
    );
  };

  // Supprimer une annonce
  const deleteAnnouncement = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) {
      setAnnouncements(prev => prev.filter(announcement => announcement.id !== id));
      setSelectedAnnouncements(prev => prev.filter(announcementId => announcementId !== id));
    }
  };

  // Supprimer plusieurs annonces
  const deleteSelected = () => {
    if (selectedAnnouncements.length === 0) return;
    if (window.confirm(`Supprimer ${selectedAnnouncements.length} annonce(s) sélectionnée(s) ?`)) {
      setAnnouncements(prev => prev.filter(announcement => !selectedAnnouncements.includes(announcement.id)));
      setSelectedAnnouncements([]);
    }
  };

  // Changer le statut d'une annonce
  const updateStatus = (id, newStatus) => {
    setAnnouncements(prev => 
      prev.map(announcement => 
        announcement.id === id 
          ? { ...announcement, status: newStatus }
          : announcement
      )
    );
  };

  // Exporter les données
  const exportData = () => {
    const dataToExport = selectedAnnouncements.length > 0 
      ? announcements.filter(a => selectedAnnouncements.includes(a.id))
      : announcements;
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `annonces-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  // Rendu du statut
  const renderStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: <Clock size={14} />, label: 'En attente' },
      validated: { color: 'bg-green-100 text-green-800', icon: <CheckCircle size={14} />, label: 'Validée' },
      rejected: { color: 'bg-red-100 text-red-800', icon: <XCircle size={14} />, label: 'Rejetée' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.icon}
        {config.label}
      </span>
    );
  };

  // Rendu du type
  const renderTypeBadge = (type) => {
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
        type === 'vente' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
      }`}>
        <Tag size={12} />
        {type === 'vente' ? 'Vente' : 'Location'}
      </span>
    );
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mes annonces</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {filteredAnnouncements.length} annonce(s) trouvée(s)
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          {selectedAnnouncements.length > 0 && (
            <>
              <button
                onClick={deleteSelected}
                className="px-4 py-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <Trash2 size={18} />
                Supprimer ({selectedAnnouncements.length})
              </button>
              <button
                onClick={() => selectedAnnouncements.forEach(id => updateStatus(id, 'validated'))}
                className="px-4 py-2 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <CheckCircle size={18} />
                Valider ({selectedAnnouncements.length})
              </button>
            </>
          )}
          
          <Link
            to="/owner/annonces/add"
            className="px-4 py-2 bg-primary  hover:bg-primary/90 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <Plus size={18} />
            Nouvelle annonce
          </Link>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Recherche */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filtre type */}
          <div className="relative">
            <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary appearance-none"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">Tous les types</option>
              <option value="vente">Vente</option>
              <option value="location">Location</option>
            </select>
          </div>

          {/* Filtre statut */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary appearance-none"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="validated">Validées</option>
              <option value="rejected">Rejetées</option>
            </select>
          </div>

          {/* Bouton exporter */}
          <button
            onClick={exportData}
            className="px-4 py-2.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Download size={18} />
            Exporter
          </button>
        </div>
      </div>

      {/* Tableau des annonces */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* En-tête du tableau */}
        <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
          <div className="col-span-1">
            <input
              type="checkbox"
              checked={selectedAnnouncements.length === filteredAnnouncements.length && filteredAnnouncements.length > 0}
              onChange={toggleSelectAll}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
          </div>
          <div className="col-span-4 font-medium text-gray-700 dark:text-gray-300">Annonce</div>
          <div className="col-span-2 font-medium text-gray-700 dark:text-gray-300">Localisation</div>
          <div className="col-span-2 font-medium text-gray-700 dark:text-gray-300">Type</div>
          <div className="col-span-2 font-medium text-gray-700 dark:text-gray-300">Statut</div>
          <div className="col-span-1 font-medium text-gray-700 dark:text-gray-300">Actions</div>
        </div>

        {/* Liste des annonces */}
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredAnnouncements.map((announcement) => (
            <div key={announcement.id} className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
              {/* Checkbox */}
              <div className="col-span-1 flex items-center">
                <input
                  type="checkbox"
                  checked={selectedAnnouncements.includes(announcement.id)}
                  onChange={() => toggleSelectAnnouncement(announcement.id)}
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
              </div>

              {/* Annonce */}
              <div className="col-span-4">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={announcement.images[0]}
                      alt={announcement.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-medium text-gray-900 dark:text-white truncate">
                      {announcement.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <DollarSign size={14} className="text-gray-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {announcement.price}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                      <Calendar size={12} />
                      {announcement.date}
                    </div>
                  </div>
                </div>
              </div>

              {/* Localisation */}
              <div className="col-span-2 flex items-center">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">{announcement.location}</span>
                </div>
              </div>

              {/* Type */}
              <div className="col-span-2 flex items-center">
                {renderTypeBadge(announcement.type)}
              </div>

              {/* Statut */}
              <div className="col-span-2 flex items-center">
                {renderStatusBadge(announcement.status)}
              </div>

              {/* Actions */}
              <div className="col-span-1 flex items-center justify-end">
                <div className="relative">
                  <button className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    <MoreVertical size={20} />
                  </button>
                  
                  {/* Menu déroulant d'actions */}
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10 hidden group-hover:block">
                    <div className="py-1">
                      <Link
                        to={`/admin/announcements/${announcement.id}`}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <Eye size={16} />
                        Voir détails
                      </Link>
                      
                      {announcement.status === 'pending' && (
                        <>
                          <Link
                            to={`/admin/announcements/edit/${announcement.id}`}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <Edit size={16} />
                            Modifier
                          </Link>
                          
                          <button
                            onClick={() => updateStatus(announcement.id, 'validated')}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-green-600 dark:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                          >
                            <CheckCircle size={16} />
                            Valider
                          </button>
                          
                          <button
                            onClick={() => updateStatus(announcement.id, 'rejected')}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                          >
                            <XCircle size={16} />
                            Rejeter
                          </button>
                        </>
                      )}
                      
                      {announcement.status === 'pending' && (
                        <button
                          onClick={() => deleteAnnouncement(announcement.id)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                        >
                          <Trash2 size={16} />
                          Supprimer
                        </button>
                      )}
                      
                      <Link
                        to={`/admin/announcements/history/${announcement.id}`}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <Calendar size={16} />
                        Historique
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 dark:text-blue-400">Total annonces</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{announcements.length}</p>
            </div>
            <Home className="text-blue-500" size={24} />
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-600 dark:text-yellow-400">En attente</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {announcements.filter(a => a.status === 'pending').length}
              </p>
            </div>
            <Clock className="text-yellow-500" size={24} />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 dark:text-green-400">Validées</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {announcements.filter(a => a.status === 'validated').length}
              </p>
            </div>
            <CheckCircle className="text-green-500" size={24} />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 dark:text-purple-400">Vues totales</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {announcements.reduce((sum, a) => sum + a.views, 0)}
              </p>
            </div>
            <Eye className="text-purple-500" size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementsList;