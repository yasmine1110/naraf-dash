import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  MapPin,
  Bed,
  Bath,
  Square,
  DollarSign,
  Eye,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  Calendar,
  Star,
  Heart,
  CheckCircle,
  Clock,
  XCircle,
  MoreVertical,
  Download,
  Printer,
  Share2
} from 'lucide-react';

const OwnerProperties = () => {
  // Données simulées des propriétés
  const [properties, setProperties] = useState([
    {
      id: 1,
      title: "Villa moderne avec piscine",
      address: "123 Avenue des Champs, Paris 16ème",
      type: "vente",
      price: "850,000 €",
      bedrooms: 4,
      bathrooms: 3,
      area: "220",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&auto=format&fit=crop"
      ],
      views: 124,
      likes: 42,
      dateAdded: "2024-01-15",
      description: "Magnifique villa moderne avec piscine à débordement, jardin paysagé et garage double."
    },
    {
      id: 2,
      title: "Appartement lumineux centre-ville",
      address: "45 Rue du Commerce, Lyon",
      type: "location",
      price: "1,200 €/mois",
      bedrooms: 2,
      bathrooms: 1,
      area: "85",
      status: "pending",
      images: [
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w-800&auto=format&fit=crop"
      ],
      views: 89,
      likes: 28,
      dateAdded: "2024-01-16",
      description: "Appartement refait à neuf au cœur de Lyon, proche de tous les commerces."
    },
    {
      id: 3,
      title: "Maison de campagne rénovée",
      address: "Route de la Vallée, Normandie",
      type: "vente",
      price: "320,000 €",
      bedrooms: 3,
      bathrooms: 2,
      area: "180",
      status: "sold",
      images: [
        "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&auto=format&fit=crop"
      ],
      views: 156,
      likes: 37,
      dateAdded: "2024-01-10",
      description: "Charmante maison de campagne entièrement rénovée avec grand terrain."
    },
    {
      id: 4,
      title: "Studio étudiant moderne",
      address: "12 Rue des Écoles, Bordeaux",
      type: "location",
      price: "650 €/mois",
      bedrooms: 1,
      bathrooms: 1,
      area: "35",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop"
      ],
      views: 210,
      likes: 51,
      dateAdded: "2024-01-05",
      description: "Studio entièrement meublé et équipé à proximité des universités."
    },
    {
      id: 5,
      title: "Appartement avec terrasse",
      address: "78 Boulevard Haussmann, Paris 9ème",
      type: "location",
      price: "1,800 €/mois",
      bedrooms: 3,
      bathrooms: 2,
      area: "95",
      status: "pending",
      images: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop"
      ],
      views: 92,
      likes: 31,
      dateAdded: "2024-01-18",
      description: "Bel appartement avec grande terrasse et vue dégagée."
    },
    {
      id: 6,
      title: "Loft industriel",
      address: "Quai de la Seine, Paris 19ème",
      type: "vente",
      price: "650,000 €",
      bedrooms: 2,
      bathrooms: 2,
      area: "110",
      status: "active",
      images: [
        "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&auto=format&fit=crop"
      ],
      views: 178,
      likes: 45,
      dateAdded: "2024-01-12",
      description: "Loft industriel lumineux avec hauts plafonds et grandes baies vitrées."
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [favorites, setFavorites] = useState([1, 4]);
  const [selectedProperties, setSelectedProperties] = useState([]);

  // Fonction pour obtenir la couleur du statut
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'sold': return 'bg-blue-100 text-blue-800';
      case 'rented': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Fonction pour obtenir le label du statut
  const getStatusLabel = (status) => {
    switch (status) {
      case 'active': return 'Disponible';
      case 'pending': return 'En attente';
      case 'sold': return 'Vendue';
      case 'rented': return 'Louée';
      default: return status;
    }
  };

  // Fonction pour obtenir l'icône du statut
  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <CheckCircle size={14} />;
      case 'pending': return <Clock size={14} />;
      case 'sold': return <DollarSign size={14} />;
      case 'rented': return <Home size={14} />;
      default: return null;
    }
  };

  // Filtrer les propriétés
  const filteredProperties = properties.filter(property => {
    const matchesSearch = 
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || property.status === statusFilter;
    const matchesType = typeFilter === 'all' || property.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  // Toggle favori
  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id)
        : [...prev, id]
    );
  };

  // Supprimer une propriété
  const deleteProperty = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette propriété ?')) {
      setProperties(prev => prev.filter(property => property.id !== id));
      setSelectedProperties(prev => prev.filter(propertyId => propertyId !== id));
    }
  };

  // Supprimer plusieurs propriétés
  const deleteSelected = () => {
    if (selectedProperties.length === 0) return;
    if (window.confirm(`Supprimer ${selectedProperties.length} propriété(s) sélectionnée(s) ?`)) {
      setProperties(prev => prev.filter(property => !selectedProperties.includes(property.id)));
      setSelectedProperties([]);
    }
  };

  // Toggle sélection
  const toggleSelectProperty = (id) => {
    setSelectedProperties(prev => 
      prev.includes(id) 
        ? prev.filter(propertyId => propertyId !== id)
        : [...prev, id]
    );
  };

  // Toggle sélection toutes
  const toggleSelectAll = () => {
    if (selectedProperties.length === filteredProperties.length) {
      setSelectedProperties([]);
    } else {
      setSelectedProperties(filteredProperties.map(p => p.id));
    }
  };

  // Statistiques
  const stats = {
    total: properties.length,
    active: properties.filter(p => p.status === 'active').length,
    pending: properties.filter(p => p.status === 'pending').length,
    sold: properties.filter(p => p.status === 'sold').length,
    rented: properties.filter(p => p.status === 'rented').length,
    totalViews: properties.reduce((sum, p) => sum + p.views, 0),
    totalLikes: properties.reduce((sum, p) => sum + p.likes, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Mes propriétés
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Gérez toutes vos propriétés immobilières
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              {selectedProperties.length > 0 && (
                <button
                  onClick={deleteSelected}
                  className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  <Trash2 size={18} />
                  Supprimer ({selectedProperties.length})
                </button>
              )}
              
              <Link
                to="/owner/properties/add"
                className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <Plus size={18} />
                Nouvelle propriété
              </Link>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total propriétés</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.total}</p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <Home className="text-blue-600 dark:text-blue-400" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Disponibles</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.active}</p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                <CheckCircle className="text-green-600 dark:text-green-400" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">En attente</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.pending}</p>
              </div>
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                <Clock className="text-yellow-600 dark:text-yellow-400" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total vues</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.totalViews}</p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <Eye className="text-purple-600 dark:text-purple-400" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Filtres et recherche */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Recherche */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher une propriété..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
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
                <option value="active">Disponible</option>
                <option value="pending">En attente</option>
                <option value="sold">Vendue</option>
                <option value="rented">Louée</option>
              </select>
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
                <option value="vente">À vendre</option>
                <option value="location">À louer</option>
              </select>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Download size={18} />
                Exporter
              </button>
              <button className="px-4 py-2.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                <Printer size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Sélection multiple */}
        {selectedProperties.length > 0 && (
          <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedProperties.length === filteredProperties.length}
                    onChange={toggleSelectAll}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="font-medium text-blue-800 dark:text-blue-300">
                    {selectedProperties.length} propriété(s) sélectionnée(s)
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors">
                  Modifier le statut
                </button>
                <button className="px-3 py-1.5 text-sm bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors">
                  Archiver
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Grid des propriétés */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <div 
              key={property.id} 
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image et overlay */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Overlay avec actions */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button
                      onClick={() => toggleFavorite(property.id)}
                      className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                    >
                      <Heart 
                        size={20} 
                        className={favorites.includes(property.id) ? "fill-red-500 text-red-500" : "text-gray-600"}
                      />
                    </button>
                    <button className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
                      <Share2 size={20} className="text-gray-600" />
                    </button>
                  </div>
                </div>
                
                {/* Badge statut */}
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(property.status)}`}>
                    {getStatusIcon(property.status)}
                    {getStatusLabel(property.status)}
                  </span>
                </div>
                
                {/* Badge type */}
                <div className="absolute top-4 left-32">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    property.type === 'vente' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-purple-100 text-purple-800'
                  }`}>
                    {property.type === 'vente' ? 'À vendre' : 'À louer'}
                  </span>
                </div>
                
                {/* Checkbox sélection */}
                <div className="absolute top-4 right-4 group-hover:hidden">
                  <input
                    type="checkbox"
                    checked={selectedProperties.includes(property.id)}
                    onChange={() => toggleSelectProperty(property.id)}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                </div>
              </div>

              {/* Contenu de la carte */}
              <div className="p-5">
                {/* Titre et prix */}
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate">
                      {property.title}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 mt-1">
                      <MapPin size={14} />
                      <span className="truncate">{property.address}</span>
                    </div>
                  </div>
                  <div className="text-xl font-bold text-primary ml-4 whitespace-nowrap">
                    {property.price}
                  </div>
                </div>

                {/* Caractéristiques */}
                <div className="grid grid-cols-3 gap-3 py-4 border-y border-gray-100 dark:border-gray-700 my-4">
                  <div className="flex flex-col items-center">
                    <Bed size={20} className="text-gray-400 mb-1" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{property.bedrooms}</span>
                    <span className="text-xs text-gray-500">Chambres</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Bath size={20} className="text-gray-400 mb-1" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{property.bathrooms}</span>
                    <span className="text-xs text-gray-500">SDB</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Square size={20} className="text-gray-400 mb-1" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{property.area} m²</span>
                    <span className="text-xs text-gray-500">Surface</span>
                  </div>
                </div>

                {/* Statistiques et date */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Eye size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{property.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{property.likes}</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar size={12} />
                    {property.dateAdded}
                  </div>
                </div>

                {/* Boutons d'action */}
                <div className="grid grid-cols-3 gap-2">
                  <Link
                    to={`/owner/properties/${property.id}`}
                    className="px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Eye size={16} />
                    <span className="text-sm">Voir</span>
                  </Link>
                  
                  <Link
                    to={`/owner/properties/edit/${property.id}`}
                    className="px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 dark:text-blue-400 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Edit size={16} />
                    <span className="text-sm">Modifier</span>
                  </Link>
                  
                  <button
                    onClick={() => deleteProperty(property.id)}
                    className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 dark:text-red-400 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 size={16} />
                    <span className="text-sm">Supprimer</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message si aucune propriété */}
        {filteredProperties.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <Home className="text-gray-400" size={48} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Aucune propriété trouvée
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {searchTerm || statusFilter !== 'all' || typeFilter !== 'all'
                ? "Aucune propriété ne correspond à vos critères de recherche."
                : "Vous n'avez pas encore de propriétés enregistrées."}
            </p>
            <Link
              to="/owner/properties/add"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Plus size={20} />
              Ajouter votre première propriété
            </Link>
          </div>
        )}

        {/* Pagination */}
        {filteredProperties.length > 0 && (
          <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 dark:text-gray-400">
              Affichage de {filteredProperties.length} propriété(s) sur {properties.length}
            </p>
            <div className="flex items-center gap-2">
              <button className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                Précédent
              </button>
              <button className="px-3 py-2 bg-primary text-white rounded-lg">1</button>
              <button className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                2
              </button>
              <button className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                3
              </button>
              <button className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                Suivant
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerProperties;