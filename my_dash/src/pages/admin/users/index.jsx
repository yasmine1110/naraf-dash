import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search,
  Download,
  UserPlus,
  Users,
  CheckCircle,
  Award,
  Eye,
  Edit,
  XCircle,
  CheckCircle2,
  Star,
  Mail,
  Phone,
  Filter
} from 'lucide-react';

const AgentManagement = () => {
  // Données des agents
  const [agents, setAgents] = useState([
    {
      id: 1,
      name: "Sarah Jenkins",
      title: "Senior Agent",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDs4LV4FEN1DTGDWyux6yad6IBCBd38_DG3kMbOOKOtT1m6vLyW7yknSWH0E0vqGa6AQT3nuo9t6wqZZ70ELWQozooKZFltVOKCRkUpqTwdoAUugisEnmc6yqmn2Z-uFYhgvT1tZ9htx6jWWzcFZ-eIULiXOo3MYHlMsrvJ2KGuapCjhpKAJPjr-9l8RVHxIal7_0tQG-nBQOYGNVKQgj7fMkm2X6h2pccG616qd31q7kw4nXcLxxVt9Pdger24feo8unLW-NHdICE",
      email: "sarah.j@estate.com",
      phone: "+1 (555) 123-4567",
      status: "active",
      activeListings: 12,
      soldListings: 45,
      rating: 4.9,
      reviews: 124,
      joined: "Jan 15, 2023"
    },
    {
      id: 2,
      name: "Harvey Specter",
      title: "Partner",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8IQgLPHrQbQC0T20lGhq2Os1xdy1xcxcSGUSnxLw7j2aejxF_xQIL30Ec0QrB7jANenv318Cw-tqK3_da7kykELRQJ8wiBY6zI1ZluNPeXKF5Nu6NTM1PKL68T_5XAOhDaaV67W-OUs_oKFsXBtw2j99QWGUhjP5ht6W87cP7vV7Q4CP4hfhNpA4oi0NrXRjSgZ-9l_JBrqFuhg-9bMstwgWe2qlw0Qgq3Rz8IzWdMcwF77kwxO6p_Zund6gBnwc8-458ctlRGR4",
      email: "harvey.s@estate.com",
      phone: "+1 (555) 999-8888",
      status: "active",
      activeListings: 42,
      soldListings: 128,
      rating: 5.0,
      reviews: 312,
      joined: "Mar 10, 2022"
    },
    {
      id: 3,
      name: "Mike Ross",
      title: "Junior Agent",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzOgtkoHhxZ5RRMFnPDhodCriJdAMJ1PNm4Vd5HazXlTOenanTfmTHfDsWC0W_Qqt8vpsEMGBA4N4KIkCSnt35F7oY6Sm4vyWV9eS4J8SSTPh65pdEB46jjp9N9Dsl-GdEcbJ4tGdsjo4JLrcxDc84Vv2w3s957y9dkVBXjc8FpYHILpNLs5LOJ_7oYWFSK3FaDLxmaJBrbibt_ypruU24cga8PWiSHLwLAKVqIoD23m_pLmMGNNr9jzcVALejzWNTi9en5bRCLX4",
      email: "mike.r@estate.com",
      phone: "+1 (555) 234-5678",
      status: "onleave",
      activeListings: 5,
      soldListings: 8,
      rating: 4.2,
      reviews: 28,
      joined: "Nov 05, 2023"
    },
    {
      id: 4,
      name: "Jessica Pearson",
      title: "Managing Partner",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAE4xBX5hE9gsYn9pHvD-5obAQSH3WjzJ1a7LuvzenKM8JoPLkFiNgAibxrePpwoWqlzynGAzX2exJ4TADthAzDtK1qQ9gLLKeCBdkxZr-D8d9F2EUxfEUX7d8OiQnXpXHpHCDnamDvb8GUIXYvaz98kXuNv_dqIZ_TQ5srsh4Um34gPHsS77TpeCRjst1kv1QY2TdnOwWtaoWPYN6ZE8q7FuRCw4G8aDT5_6ov8yYlJeKApTUxRyTCP0LREG5X1jC3tFY_ubCx9Gc",
      email: "jessica.p@estate.com",
      phone: "+1 (555) 777-6666",
      status: "inactive",
      activeListings: 0,
      soldListings: 215,
      rating: 4.8,
      reviews: 89,
      joined: "Sep 12, 2021"
    }
  ]);

  // Fonctions pour les actions
  const handleViewDetails = (agentId) => {
    console.log(`Voir détails de l'agent: ${agentId}`);
  };

  const handleEditAgent = (agentId) => {
    console.log(`Modifier l'agent: ${agentId}`);
  };

  const handleToggleStatus = (agentId, currentStatus) => {
    console.log(`Changer statut de l'agent: ${agentId}, statut actuel: ${currentStatus}`);
  };

  const handleAddNewAgent = () => {
    console.log("Ajouter un nouvel agent");
  };

  const handleExportList = () => {
    console.log("Exporter la liste");
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main dark:text-white font-display min-h-screen p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Agent Management</h1>
            <p className="text-text-secondary mt-1">View, edit, and manage real estate agent accounts and performance.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={handleExportList}
              className="px-4 py-2 bg-white dark:bg-surface-dark border border-[#e7edf3] dark:border-gray-700 rounded-lg text-sm font-medium text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2"
            >
              <Download size={20} />
              Export List
            </button>
            <Link
              to="/admin/users/add"
              className="px-4 py-2 bg-blue-500  text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors shadow-sm flex items-center gap-2"
            >
              <UserPlus size={20} />
              Add New Agent
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-[#e7edf3] dark:border-gray-800 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary">
              <Users size={24} />
            </div>
            <div>
              <p className="text-text-secondary text-xs font-semibold uppercase">Total Agents</p>
              <h3 className="text-xl font-bold text-text-main dark:text-white">85</h3>
            </div>
          </div>
          
          <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-[#e7edf3] dark:border-gray-800 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-600">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-text-secondary text-xs font-semibold uppercase">Active</p>
              <h3 className="text-xl font-bold text-text-main dark:text-white">72</h3>
            </div>
          </div>
          
          <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-[#e7edf3] dark:border-gray-800 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600">
              <Award size={24} />
            </div>
            <div>
              <p className="text-text-secondary text-xs font-semibold uppercase">Top Performer</p>
              <h3 className="text-xl font-bold text-text-main dark:text-white">Harvey S.</h3>
            </div>
          </div>
          
          <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-[#e7edf3] dark:border-gray-800 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-orange-600">
              <UserPlus size={24} />
            </div>
            <div>
              <p className="text-text-secondary text-xs font-semibold uppercase">New This Month</p>
              <h3 className="text-xl font-bold text-text-main dark:text-white">5</h3>
            </div>
          </div>
        </div>

        {/* Agents Table */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e7edf3] dark:border-gray-800 shadow-sm flex flex-col">
          {/* Table Filters */}
          <div className="p-5 border-b border-[#e7edf3] dark:border-gray-800 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-2.5 text-text-secondary" size={20} />
              <input 
                className="w-full pl-10 pr-4 py-2 bg-background-light dark:bg-gray-800 border-none rounded-lg text-sm text-text-main dark:text-white focus:ring-2 focus:ring-primary placeholder:text-text-secondary"
                placeholder="Filter by name, email or phone..."
                type="text"
              />
            </div>
            
            <div className="flex w-full md:w-auto items-center gap-3">
              <select className="py-2 pl-3 pr-10 bg-background-light dark:bg-gray-800 border-none rounded-lg text-sm text-text-main dark:text-white focus:ring-2 focus:ring-primary cursor-pointer">
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
              
              <select className="py-2 pl-3 pr-10 bg-background-light dark:bg-gray-800 border-none rounded-lg text-sm text-text-main dark:text-white focus:ring-2 focus:ring-primary cursor-pointer">
                <option>Sort by Name</option>
                <option>Sort by Listings</option>
                <option>Sort by Date Added</option>
              </select>
              
              <button className="p-2 bg-background-light dark:bg-gray-800 rounded-lg text-text-secondary hover:text-primary transition-colors border border-transparent hover:border-primary/20">
                <Filter size={20} />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-background-light dark:bg-gray-800/50 text-xs text-text-secondary font-semibold uppercase tracking-wider border-b border-[#e7edf3] dark:border-gray-800">
                  <th className="px-6 py-4 w-12 text-center">
                    <input 
                      className="rounded border-gray-300 text-primary focus:ring-primary bg-transparent" 
                      type="checkbox"
                    />
                  </th>
                  <th className="px-6 py-4">Agent Name</th>
                  <th className="px-6 py-4">Contact Info</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Listings</th>
                  <th className="px-6 py-4">Performance</th>
                  <th className="px-6 py-4">Joined</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7edf3] dark:divide-gray-800">
                {/* Utilisation de map() pour afficher la liste des agents */}
                {agents.map((agent) => (
                  <tr key={agent.id} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4 text-center">
                      <input 
                        className="rounded border-gray-300 text-primary focus:ring-primary bg-transparent" 
                        type="checkbox"
                      />
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="bg-center bg-no-repeat bg-cover rounded-full size-10 ring-2 ring-gray-100 dark:ring-gray-700"
                          style={{ backgroundImage: `url("${agent.image}")` }}
                        />
                        <div>
                          <p className="text-sm font-bold text-text-main dark:text-white">{agent.name}</p>
                          <p className="text-xs text-text-secondary">{agent.title}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-1.5 text-sm text-text-main dark:text-gray-300">
                          <Mail size={16} className="text-text-secondary" />
                          {agent.email}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                          <Phone size={14} />
                          {agent.phone}
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium
                        ${agent.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : ''}
                        ${agent.status === 'onleave' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500' : ''}
                        ${agent.status === 'inactive' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' : ''}`}>
                        <span className={`w-1.5 h-1.5 rounded-full
                          ${agent.status === 'active' ? 'bg-green-500' : ''}
                          ${agent.status === 'onleave' ? 'bg-yellow-500' : ''}
                          ${agent.status === 'inactive' ? 'bg-red-500' : ''}`}>
                        </span>
                        {agent.status === 'active' ? 'Active' : 
                         agent.status === 'onleave' ? 'On Leave' : 'Inactive'}
                      </span>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="text-center">
                          <span className="block text-sm font-bold text-text-main dark:text-white">{agent.activeListings}</span>
                          <span className="text-[10px] text-text-secondary uppercase">Active</span>
                        </div>
                        <div className="w-px h-6 bg-gray-200 dark:bg-gray-700"></div>
                        <div className="text-center">
                          <span className="block text-sm font-bold text-text-main dark:text-white">{agent.soldListings}</span>
                          <span className="text-[10px] text-text-secondary uppercase">Sold</span>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star size={18} className="fill-current" />
                        <span className="text-sm font-medium text-text-main dark:text-white">{agent.rating}</span>
                        <span className="text-xs text-text-secondary ml-1">({agent.reviews})</span>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 text-sm text-text-secondary">
                      {agent.joined}
                    </td>
                    
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleViewDetails(agent.id)}
                          className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-primary/5 transition-colors"
                          title="View Details"
                        >
                          <Eye size={20} />
                        </button>
                        
                        <button 
                          onClick={() => handleEditAgent(agent.id)}
                          className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-primary/5 transition-colors"
                          title="Edit Agent"
                        >
                          <Edit size={20} />
                        </button>
                        
                        <button 
                          onClick={() => handleToggleStatus(agent.id, agent.status)}
                          className="p-2 rounded-lg text-text-secondary hover:text-red-500 hover:bg-red-500/5 transition-colors"
                          title={agent.status === 'inactive' ? 'Activate' : 'Deactivate'}
                        >
                          {agent.status === 'inactive' ? (
                            <CheckCircle2 size={20} />
                          ) : (
                            <XCircle size={20} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-[#e7edf3] dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-text-secondary">
              Showing <span className="font-medium text-text-main dark:text-white">1</span> to <span className="font-medium text-text-main dark:text-white">4</span> of <span className="font-medium text-text-main dark:text-white">85</span> agents
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 border border-[#e7edf3] dark:border-gray-700 rounded-lg text-sm font-medium text-text-secondary hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50" disabled>
                Previous
              </button>
              <button className="px-3 py-1.5 border border-[#e7edf3] dark:border-gray-700 rounded-lg text-sm font-medium text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentManagement;