import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search,
  Download,
  UserPlus,
  Users,
  Home,
  DollarSign,
  Calendar,
  Mail,
  Phone,
  Eye,
  Edit,
  XCircle,
  Filter
} from 'lucide-react';

const PropertyOwnersManagement = () => {
  // Données des propriétaires
  const [owners, setOwners] = useState([
    {
      id: 1,
      firstName: "John",
      lastName: "Smith",
      initials: "JS",
      email: "john.smith@example.com",
      phone: "+1 (555) 123-4567",
      propertiesCount: 4,
      registrationDate: "Oct 12, 2023",
      status: "active",
      totalPropertiesValue: "$2.8M",
      lastPayment: "Nov 15, 2024",
      avatarColor: "bg-primary/10 text-primary"
    },
    {
      id: 2,
      firstName: "Sarah",
      lastName: "Miller",
      initials: "SM",
      email: "s.miller@outlook.com",
      phone: "+1 (555) 987-6543",
      propertiesCount: 12,
      registrationDate: "Jan 05, 2024",
      status: "active",
      totalPropertiesValue: "$8.5M",
      lastPayment: "Dec 01, 2024",
      avatarColor: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300"
    },
    {
      id: 3,
      firstName: "Michael",
      lastName: "Chen",
      initials: "MC",
      email: "mchen@realestate.biz",
      phone: "+1 (555) 444-5566",
      propertiesCount: 2,
      registrationDate: "Feb 18, 2024",
      status: "pending",
      totalPropertiesValue: "$1.2M",
      lastPayment: "Oct 30, 2024",
      avatarColor: "bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-300"
    },
    {
      id: 4,
      firstName: "Emma",
      lastName: "Wilson",
      initials: "EW",
      email: "emma.w@gmail.com",
      phone: "+1 (555) 777-8899",
      propertiesCount: 7,
      registrationDate: "May 30, 2024",
      status: "active",
      totalPropertiesValue: "$4.3M",
      lastPayment: "Nov 28, 2024",
      avatarColor: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-300"
    },
    {
      id: 5,
      firstName: "Robert",
      lastName: "Johnson",
      initials: "RJ",
      email: "robert.j@company.com",
      phone: "+1 (555) 333-2222",
      propertiesCount: 3,
      registrationDate: "Mar 22, 2024",
      status: "active",
      totalPropertiesValue: "$1.9M",
      lastPayment: "Dec 05, 2024",
      avatarColor: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-300"
    },
    {
      id: 6,
      firstName: "Lisa",
      lastName: "Anderson",
      initials: "LA",
      email: "lisa.anderson@mail.com",
      phone: "+1 (555) 666-5555",
      propertiesCount: 9,
      registrationDate: "Jul 14, 2023",
      status: "inactive",
      totalPropertiesValue: "$5.7M",
      lastPayment: "Sep 10, 2024",
      avatarColor: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-300"
    }
  ]);

  // État pour la recherche
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Filtrer les propriétaires
  const filteredOwners = owners.filter(owner => {
    const matchesSearch = 
      owner.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      owner.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      owner.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || owner.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Fonctions pour les actions
  const handleViewDetails = (ownerId) => {
    console.log(`Voir détails du propriétaire: ${ownerId}`);
    // Implémentez la navigation ou modal pour voir les détails
  };

  const handleEditOwner = (ownerId) => {
    console.log(`Modifier le propriétaire: ${ownerId}`);
    // Implémentez la navigation ou modal pour l'édition
  };

  const handleDeleteOwner = (ownerId) => {
    console.log(`Supprimer le propriétaire: ${ownerId}`);
    const confirmDelete = window.confirm("Êtes-vous sûr de vouloir supprimer ce propriétaire ?");
    if (confirmDelete) {
      setOwners(owners.filter(owner => owner.id !== ownerId));
    }
  };

  const handleExportList = () => {
    console.log("Exporter la liste des propriétaires");
    // Implémentez l'exportation CSV ou PDF
  };

  const handleToggleStatus = (ownerId, currentStatus) => {
    console.log(`Changer statut du propriétaire: ${ownerId}, statut actuel: ${currentStatus}`);
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    setOwners(owners.map(owner => 
      owner.id === ownerId ? { ...owner, status: newStatus } : owner
    ));
  };

  // Calculer les statistiques
  const totalOwners = owners.length;
  const totalProperties = owners.reduce((sum, owner) => sum + owner.propertiesCount, 0);
  const activeOwners = owners.filter(owner => owner.status === 'active').length;
  const newThisMonth = 3; // Vous pouvez calculer cela dynamiquement

  return (
    <div className="flex-1 p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-[#0d141b] dark:text-white">Property Owners</h1>
            <p className="text-[#4c739a] text-base font-normal mt-1">Manage and view all registered property owners in the system.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
              <input 
                className="w-full min-w-64 pl-10 pr-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-[#4c739a]"
                placeholder="Search owners by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Link
              to="/admin/proprio/add"
              className="bg-blue hover:bg-primary/90 text-white px-5 h-11 rounded-lg font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap shadow-lg shadow-primary/20"
            >
              <UserPlus size={20} />
              Add New Owner
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary">
              <Users size={24} />
            </div>
            <div>
              <p className="text-[#4c739a] text-xs font-semibold uppercase">Total Owners</p>
              <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">{totalOwners}</h3>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-600">
              <Home size={24} />
            </div>
            <div>
              <p className="text-[#4c739a] text-xs font-semibold uppercase">Total Properties</p>
              <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">{totalProperties}</h3>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-[#4c739a] text-xs font-semibold uppercase">Active Owners</p>
              <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">{activeOwners}</h3>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-orange-600">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-[#4c739a] text-xs font-semibold uppercase">New This Month</p>
              <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">{newThisMonth}</h3>
            </div>
          </div>
        </div>

        {/* Owners Table Container */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          {/* Table Filters */}
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="text-sm text-[#4c739a]">
              Showing <span className="font-medium text-[#0d141b] dark:text-white">{filteredOwners.length}</span> of <span className="font-medium text-[#0d141b] dark:text-white">{owners.length}</span> owners
            </div>
            
            <div className="flex items-center gap-3">
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="py-2 pl-3 pr-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
              </select>
              
              <button 
                onClick={handleExportList}
                className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-[#0d141b] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
              >
                <Download size={20} />
                Export
              </button>
              
              <button className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[#4c739a] hover:text-primary transition-colors">
                <Filter size={20} />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                  <th className="px-6 py-4 text-sm font-bold text-[#0d141b] dark:text-white uppercase tracking-wider">Owner Name</th>
                  <th className="px-6 py-4 text-sm font-bold text-[#0d141b] dark:text-white uppercase tracking-wider">Contact Information</th>
                  <th className="px-6 py-4 text-sm font-bold text-[#0d141b] dark:text-white uppercase tracking-wider">Properties</th>
                  <th className="px-6 py-4 text-sm font-bold text-[#0d141b] dark:text-white uppercase tracking-wider">Registration Date</th>
                  <th className="px-6 py-4 text-sm font-bold text-[#0d141b] dark:text-white uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredOwners.length > 0 ? (
                  filteredOwners.map((owner) => (
                    <tr key={owner.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`size-10 rounded-full ${owner.avatarColor} flex items-center justify-center font-bold text-sm`}>
                            {owner.initials}
                          </div>
                          <div>
                            <p className="font-semibold text-[#0d141b] dark:text-white">
                              {owner.firstName} {owner.lastName}
                            </p>
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs mt-1
                              ${owner.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : ''}
                              ${owner.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : ''}
                              ${owner.status === 'inactive' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' : ''}`}>
                              <span className={`w-1.5 h-1.5 rounded-full
                                ${owner.status === 'active' ? 'bg-green-500' : ''}
                                ${owner.status === 'pending' ? 'bg-yellow-500' : ''}
                                ${owner.status === 'inactive' ? 'bg-red-500' : ''}`}>
                              </span>
                              {owner.status === 'active' ? 'Active' : 
                               owner.status === 'pending' ? 'Pending' : 'Inactive'}
                            </span>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-0.5">
                          <div className="flex items-center gap-1.5 text-sm text-[#0d141b] dark:text-gray-300">
                            <Mail size={16} className="text-[#4c739a]" />
                            {owner.email}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-[#4c739a]">
                            <Phone size={14} />
                            {owner.phone}
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                            {owner.propertiesCount} Properties
                          </span>
                          <div className="flex items-center gap-1 text-xs text-[#4c739a]">
                            <DollarSign size={12} />
                            {owner.totalPropertiesValue}
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-[#4c739a]">
                        {owner.registrationDate}
                      </td>
                      
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleViewDetails(owner.id)}
                            className="p-2 text-[#4c739a] hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye size={20} />
                          </button>
                          
                          <button 
                            onClick={() => handleEditOwner(owner.id)}
                            className="p-2 text-[#4c739a] hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                            title="Edit Owner"
                          >
                            <Edit size={20} />
                          </button>
                          
                          <button 
                            onClick={() => handleToggleStatus(owner.id, owner.status)}
                            className={`p-2 rounded-lg transition-colors ${
                              owner.status === 'active' || owner.status === 'pending'
                                ? 'text-[#4c739a] hover:text-red-500 hover:bg-red-50'
                                : 'text-[#4c739a] hover:text-green-500 hover:bg-green-50'
                            }`}
                            title={owner.status === 'active' || owner.status === 'pending' ? 'Deactivate' : 'Activate'}
                          >
                            <XCircle size={20} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-[#4c739a]">
                      No owners found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
            <p className="text-sm text-[#4c739a]">
              Showing <span className="font-medium text-[#0d141b] dark:text-white">1</span> to <span className="font-medium text-[#0d141b] dark:text-white">{filteredOwners.length}</span> of <span className="font-medium text-[#0d141b] dark:text-white">{owners.length}</span> results
            </p>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 text-sm font-medium text-[#4c739a] hover:text-primary border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800 transition-colors disabled:opacity-50" disabled>
                Previous
              </button>
              <button className="px-3 py-1 text-sm font-medium text-white bg-primary rounded border border-primary">1</button>
              <button className="px-3 py-1 text-sm font-medium text-[#4c739a] hover:text-primary border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800 transition-colors">2</button>
              <button className="px-3 py-1 text-sm font-medium text-[#4c739a] hover:text-primary border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800 transition-colors">3</button>
              <button className="px-3 py-1 text-sm font-medium text-[#4c739a] hover:text-primary border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800 transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyOwnersManagement;