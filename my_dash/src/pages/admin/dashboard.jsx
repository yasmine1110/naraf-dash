import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search,
  Download,
  UserPlus,
  Users,
  Mail,
  Phone,
  MapPin,
  Building,
  Eye,
  Edit,
  XCircle,
  Filter,
  Calendar,
  DollarSign,
  CheckCircle
} from 'lucide-react';

const ClientsManagement = () => {
  // Données des clients
  const [clients, setClients] = useState([
    {
      id: 1,
      firstName: "James",
      lastName: "Wilson",
      company: "Wilson Enterprises",
      email: "james@wilson.com",
      phone: "+1 (555) 123-4567",
      address: "123 Business Ave, New York",
      type: "Corporate",
      status: "active",
      projects: 12,
      totalSpent: "$85,000",
      lastContact: "Nov 15, 2024"
    },
    {
      id: 2,
      firstName: "Sarah",
      lastName: "Miller",
      company: "Miller & Co",
      email: "sarah@millerco.com",
      phone: "+1 (555) 987-6543",
      address: "456 Commerce St, Los Angeles",
      type: "Corporate",
      status: "active",
      projects: 8,
      totalSpent: "$42,500",
      lastContact: "Dec 01, 2024"
    },
    {
      id: 3,
      firstName: "Michael",
      lastName: "Chen",
      company: "Tech Solutions Inc",
      email: "michael@techsolutions.com",
      phone: "+1 (555) 444-5566",
      address: "789 Tech Blvd, San Francisco",
      type: "Startup",
      status: "pending",
      projects: 3,
      totalSpent: "$15,000",
      lastContact: "Oct 30, 2024"
    },
    {
      id: 4,
      firstName: "Emma",
      lastName: "Rodriguez",
      company: "Rodriguez Properties",
      email: "emma@rodriguezprop.com",
      phone: "+1 (555) 777-8899",
      address: "101 Real Estate Dr, Miami",
      type: "Individual",
      status: "active",
      projects: 5,
      totalSpent: "$28,000",
      lastContact: "Nov 28, 2024"
    },
    {
      id: 5,
      firstName: "Robert",
      lastName: "Johnson",
      company: "Johnson Holdings",
      email: "robert@johnsonholdings.com",
      phone: "+1 (555) 333-2222",
      address: "202 Finance St, Chicago",
      type: "Corporate",
      status: "inactive",
      projects: 15,
      totalSpent: "$120,000",
      lastContact: "Sep 10, 2024"
    }
  ]);

  // État pour la recherche
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Filtrer les clients
  const filteredClients = clients.filter(client => {
    const matchesSearch = 
      client.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === "all" || client.type === typeFilter;
    const matchesStatus = statusFilter === "all" || client.status === statusFilter;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleDeleteClient = (clientId) => {
    const confirmDelete = window.confirm("Êtes-vous sûr de vouloir supprimer ce client ?");
    if (confirmDelete) {
      setClients(clients.filter(client => client.id !== clientId));
    }
  };

  const handleViewDetails = (clientId) => {
    console.log(`Voir détails du client: ${clientId}`);
  };

  const handleEditClient = (clientId) => {
    console.log(`Modifier le client: ${clientId}`);
  };

  const handleExportList = () => {
    console.log("Exporter la liste des clients");
  };

  // Calculer les statistiques
  const totalClients = clients.length;
  const activeClients = clients.filter(client => client.status === 'active').length;
  const corporateClients = clients.filter(client => client.type === 'Corporate').length;
  const totalRevenue = clients.reduce((sum, client) => {
    const amount = parseFloat(client.totalSpent.replace('$', '').replace(',', ''));
    return sum + (isNaN(amount) ? 0 : amount);
  }, 0);

  return (
    <div className="flex-1 p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-[#0d141b] dark:text-white">Clients Management</h1>
            <p className="text-[#4c739a] text-base font-normal mt-1">Manage all client accounts and relationships.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
              <input 
                className="w-full min-w-64 pl-10 pr-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-[#4c739a]"
                placeholder="Search clients by name or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Link
              to="/admin/addclient"
              className="bg-primary hover:bg-primary/90 text-white px-5 h-11 rounded-lg font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap shadow-lg shadow-primary/20"
            >
              <UserPlus size={20} />
              Add New Client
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
              <p className="text-[#4c739a] text-xs font-semibold uppercase">Total Clients</p>
              <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">{totalClients}</h3>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-600">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-[#4c739a] text-xs font-semibold uppercase">Active Clients</p>
              <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">{activeClients}</h3>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600">
              <Building size={24} />
            </div>
            <div>
              <p className="text-[#4c739a] text-xs font-semibold uppercase">Corporate Clients</p>
              <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">{corporateClients}</h3>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-orange-600">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-[#4c739a] text-xs font-semibold uppercase">Total Revenue</p>
              <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">${totalRevenue.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        {/* Clients Table */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          {/* Table Filters */}
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="text-sm text-[#4c739a]">
              Showing <span className="font-medium text-[#0d141b] dark:text-white">{filteredClients.length}</span> of <span className="font-medium text-[#0d141b] dark:text-white">{clients.length}</span> clients
            </div>
            
            <div className="flex items-center gap-3">
              <select 
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="py-2 pl-3 pr-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
              >
                <option value="all">All Types</option>
                <option value="Corporate">Corporate</option>
                <option value="Startup">Startup</option>
                <option value="Individual">Individual</option>
                <option value="Government">Government</option>
                <option value="Non-Profit">Non-Profit</option>
              </select>
              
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
                  <th className="px-6 py-4 text-sm font-bold text-[#0d141b] dark:text-white uppercase tracking-wider">Client</th>
                  <th className="px-6 py-4 text-sm font-bold text-[#0d141b] dark:text-white uppercase tracking-wider">Contact Information</th>
                  <th className="px-6 py-4 text-sm font-bold text-[#0d141b] dark:text-white uppercase tracking-wider">Type & Status</th>
                  <th className="px-6 py-4 text-sm font-bold text-[#0d141b] dark:text-white uppercase tracking-wider">Projects & Revenue</th>
                  <th className="px-6 py-4 text-sm font-bold text-[#0d141b] dark:text-white uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredClients.length > 0 ? (
                  filteredClients.map((client) => (
                    <tr key={client.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`size-10 rounded-full ${
                            client.type === 'Corporate' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300' :
                            client.type === 'Startup' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-300' :
                            client.type === 'Individual' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-300' :
                            'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-300'
                          } flex items-center justify-center font-bold text-sm`}>
                            {client.firstName[0]}{client.lastName[0]}
                          </div>
                          <div>
                            <p className="font-semibold text-[#0d141b] dark:text-white">
                              {client.firstName} {client.lastName}
                            </p>
                            <p className="text-sm text-[#4c739a]">{client.company}</p>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-0.5">
                          <div className="flex items-center gap-1.5 text-sm text-[#0d141b] dark:text-gray-300">
                            <Mail size={16} className="text-[#4c739a]" />
                            {client.email}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-[#4c739a]">
                            <Phone size={14} />
                            {client.phone}
                          </div>
                          <div className="flex items-start gap-1.5 text-xs text-[#4c739a] mt-1">
                            <MapPin size={14} className="mt-0.5" />
                            <span className="truncate max-w-[200px]">{client.address}</span>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-2">
                          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium
                            ${client.type === 'Corporate' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                              client.type === 'Startup' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                              client.type === 'Individual' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' :
                              'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'}`}>
                            <Building size={12} />
                            {client.type}
                          </span>
                          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium
                            ${client.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                              client.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                              'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full
                              ${client.status === 'active' ? 'bg-green-500' :
                                client.status === 'pending' ? 'bg-yellow-500' :
                                'bg-red-500'}`}>
                            </span>
                            {client.status === 'active' ? 'Active' : 
                             client.status === 'pending' ? 'Pending' : 'Inactive'}
                          </span>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-3">
                            <div className="text-center">
                              <span className="block text-lg font-bold text-[#0d141b] dark:text-white">{client.projects}</span>
                              <span className="text-[10px] text-[#4c739a] uppercase">Projects</span>
                            </div>
                            <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                            <div className="text-center">
                              <span className="block text-lg font-bold text-[#0d141b] dark:text-white">{client.totalSpent}</span>
                              <span className="text-[10px] text-[#4c739a] uppercase">Total Spent</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-[#4c739a] mt-1">
                            <Calendar size={12} />
                            Last contact: {client.lastContact}
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleViewDetails(client.id)}
                            className="p-2 text-[#4c739a] hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye size={20} />
                          </button>
                          
                          <button 
                            onClick={() => handleEditClient(client.id)}
                            className="p-2 text-[#4c739a] hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                            title="Edit Client"
                          >
                            <Edit size={20} />
                          </button>
                          
                          <button 
                            onClick={() => handleDeleteClient(client.id)}
                            className="p-2 text-[#4c739a] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Client"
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
                      No clients found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
            <p className="text-sm text-[#4c739a]">
              Showing <span className="font-medium text-[#0d141b] dark:text-white">1</span> to <span className="font-medium text-[#0d141b] dark:text-white">{filteredClients.length}</span> of <span className="font-medium text-[#0d141b] dark:text-white">{clients.length}</span> clients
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

export default ClientsManagement;