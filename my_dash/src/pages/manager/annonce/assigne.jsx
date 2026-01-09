// AssignAgentsForm.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  Search,
  Filter,
  User,
  Star,
  Mail,
  Phone,
  Check,
  X,
  Users,
  Award,
  MapPin,
  DollarSign,
  Home,
  Calendar,
  CheckCircle,
  Clock
} from 'lucide-react';

const AssignAgentsForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [announcement, setAnnouncement] = useState(null);
  const [selectedAgents, setSelectedAgents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSpecialty, setFilterSpecialty] = useState("all");

  // Données de l'annonce (devraient venir d'une API)
  useEffect(() => {
    const announcementData = {
      id: 1,
      title: "Modern Villa with Ocean View",
      propertyType: "Villa",
      price: "$1,200,000",
      location: "Malibu, CA",
      status: "published",
      images: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"],
      description: "Luxury villa with panoramic ocean views, private pool, and modern amenities.",
      assignedAgents: [1, 3] // IDs des agents déjà assignés
    };
    setAnnouncement(announcementData);
    
    // Agents déjà sélectionnés
    setSelectedAgents([1, 3]);
  }, [id]);

  // Liste des agents disponibles
  const [availableAgents] = useState([
    {
      id: 1,
      name: "Alex Morgan",
      email: "alex.morgan@realestate.com",
      phone: "+1 (555) 123-4567",
      rating: 4.9,
      completedDeals: 128,
      experience: "8 years",
      specialty: ["Luxury", "Villas", "Waterfront"],
      location: "Los Angeles, CA",
      status: "available",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 2,
      name: "Sarah Chen",
      email: "sarah.chen@realestate.com",
      phone: "+1 (555) 987-6543",
      rating: 4.7,
      completedDeals: 92,
      experience: "6 years",
      specialty: ["Apartments", "Commercial", "Investment"],
      location: "New York, NY",
      status: "available",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 3,
      name: "Michael Rodriguez",
      email: "m.rodriguez@realestate.com",
      phone: "+1 (555) 456-7890",
      rating: 4.8,
      completedDeals: 156,
      experience: "10 years",
      specialty: ["Luxury", "Estates", "International"],
      location: "Miami, FL",
      status: "busy",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 4,
      name: "Emily Wilson",
      email: "emily.wilson@realestate.com",
      phone: "+1 (555) 234-5678",
      rating: 4.6,
      completedDeals: 74,
      experience: "5 years",
      specialty: ["Family Homes", "Suburban", "First-time Buyers"],
      location: "Austin, TX",
      status: "available",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 5,
      name: "David Kim",
      email: "david.kim@realestate.com",
      phone: "+1 (555) 876-5432",
      rating: 4.5,
      completedDeals: 63,
      experience: "4 years",
      specialty: ["Condos", "Urban", "Tech"],
      location: "San Francisco, CA",
      status: "available",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 6,
      name: "Jennifer Taylor",
      email: "j.taylor@realestate.com",
      phone: "+1 (555) 345-6789",
      rating: 4.9,
      completedDeals: 142,
      experience: "9 years",
      specialty: ["Luxury", "Historic", "Waterfront"],
      location: "Boston, MA",
      status: "available",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    }
  ]);

  const toggleAgentSelection = (agentId) => {
    setSelectedAgents(prev => {
      if (prev.includes(agentId)) {
        return prev.filter(id => id !== agentId);
      } else {
        return [...prev, agentId];
      }
    });
  };

  const handleAssignAgents = () => {
    // Ici, vous enverriez les données à votre API
    console.log('Agents assignés:', selectedAgents);
    alert(`${selectedAgents.length} agent(s) assigné(s) avec succès!`);
    navigate('/announcements');
  };

  const filteredAgents = availableAgents.filter(agent => {
    const matchesSearch = 
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.specialty.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesSpecialty = 
      filterSpecialty === "all" || 
      agent.specialty.some(s => s.toLowerCase() === filterSpecialty.toLowerCase());
    
    return matchesSearch && matchesSpecialty;
  });

  const getStatusBadge = (status) => {
    const statusConfig = {
      available: { color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: CheckCircle },
      busy: { color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400", icon: Clock },
      offline: { color: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400", icon: X }
    };
    
    const config = statusConfig[status] || statusConfig.offline;
    const Icon = config.icon;
    
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${config.color}`}>
        <Icon size={10} />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (!announcement) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/announcements')}
              className="flex items-center gap-2 text-[#4c739a] hover:text-primary transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back to Announcements</span>
            </button>
          </div>
          
          <div className="text-sm text-[#4c739a] bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg">
            {selectedAgents.length} agent(s) selected
          </div>
        </div>

        {/* Announcement Summary */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
            <div className="w-24 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <img 
                src={announcement.images[0]} 
                alt={announcement.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-primary text-xs font-medium rounded-full">
                  {announcement.propertyType}
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-xs font-medium rounded-full">
                  {announcement.status}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white">{announcement.title}</h1>
              <div className="flex flex-wrap items-center gap-4 mt-3">
                <div className="flex items-center gap-2 text-[#4c739a]">
                  <MapPin size={16} />
                  <span>{announcement.location}</span>
                </div>
                <div className="flex items-center gap-2 text-[#4c739a]">
                  <DollarSign size={16} className="text-green-500" />
                  <span className="font-semibold text-[#0d141b] dark:text-white">{announcement.price}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={handleAssignAgents}
                disabled={selectedAgents.length === 0}
                className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  selectedAgents.length === 0
                    ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'bg-primary text-white hover:bg-primary/90'
                }`}
              >
                <Users size={18} />
                Assign Selected Agents ({selectedAgents.length})
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Agent Selection */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                  <input 
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-[#4c739a]"
                    placeholder="Search agents..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                
                <select 
                  value={filterSpecialty}
                  onChange={(e) => setFilterSpecialty(e.target.value)}
                  className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                >
                  <option value="all">All Specialties</option>
                  <option value="luxury">Luxury</option>
                  <option value="villas">Villas</option>
                  <option value="waterfront">Waterfront</option>
                  <option value="apartments">Apartments</option>
                  <option value="commercial">Commercial</option>
                  <option value="investment">Investment</option>
                </select>
                
                <button className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0d141b] dark:text-white rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2">
                  <Filter size={20} />
                  Filter Agents
                </button>
              </div>
            </div>

            {/* Agents List */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-xl font-bold text-[#0d141b] dark:text-white">Available Agents</h2>
                <p className="text-[#4c739a] mt-1">Select agents to assign to this announcement</p>
              </div>
              
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredAgents.map((agent) => (
                  <div 
                    key={agent.id}
                    className={`p-6 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer ${
                      selectedAgents.includes(agent.id) ? 'bg-blue-50 dark:bg-blue-900/10' : ''
                    }`}
                    onClick={() => toggleAgentSelection(agent.id)}
                  >
                    <div className="flex items-start gap-4">
                      {/* Checkbox */}
                      <div className="flex-shrink-0">
                        <div className={`
                          w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors
                          ${selectedAgents.includes(agent.id) 
                            ? 'bg-primary border-primary' 
                            : 'border-slate-300 dark:border-slate-600 hover:border-primary'
                          }
                        `}>
                          {selectedAgents.includes(agent.id) && (
                            <Check size={14} className="text-white" />
                          )}
                        </div>
                      </div>
                      
                      {/* Agent Avatar */}
                      <div className="flex-shrink-0">
                        <img 
                          src={agent.avatar} 
                          alt={agent.name}
                          className="w-16 h-16 rounded-lg object-cover border-2 border-white dark:border-slate-800 shadow-sm"
                        />
                      </div>
                      
                      {/* Agent Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-3">
                            <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">{agent.name}</h3>
                            {getStatusBadge(agent.status)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star size={16} className="text-yellow-500 fill-current" />
                            <span className="font-semibold">{agent.rating}</span>
                            <span className="text-sm text-[#4c739a]">({agent.completedDeals} deals)</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-[#4c739a] mb-3">
                          <div className="flex items-center gap-1">
                            <Mail size={14} />
                            <span>{agent.email}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone size={14} />
                            <span>{agent.phone}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Award size={14} />
                            <span>{agent.experience} experience</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin size={14} />
                            <span>{agent.location}</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {agent.specialty.map((spec, index) => (
                            <span 
                              key={index}
                              className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-full"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Empty State */}
              {filteredAgents.length === 0 && (
                <div className="text-center py-12">
                  <User className="mx-auto text-slate-300 dark:text-slate-700" size={64} />
                  <h3 className="mt-4 text-lg font-semibold text-[#0d141b] dark:text-white">No agents found</h3>
                  <p className="mt-2 text-[#4c739a]">Try adjusting your search criteria</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Right Column - Selected Agents & Info */}
          <div className="space-y-6">
            {/* Selected Agents Summary */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
              <h2 className="text-xl font-bold text-[#0d141b] dark:text-white mb-4">Selected Agents</h2>
              
              {selectedAgents.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="mx-auto text-slate-300 dark:text-slate-700" size={48} />
                  <p className="mt-4 text-[#4c739a]">No agents selected yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {availableAgents
                    .filter(agent => selectedAgents.includes(agent.id))
                    .map(agent => (
                      <div key={agent.id} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                        <img 
                          src={agent.avatar} 
                          alt={agent.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-[#0d141b] dark:text-white truncate">{agent.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Star size={12} className="text-yellow-500 fill-current" />
                            <span className="text-xs text-[#4c739a]">{agent.rating} • {agent.specialty[0]}</span>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleAgentSelection(agent.id);
                          }}
                          className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ))}
                  
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                    <button
                      onClick={handleAssignAgents}
                      className="w-full px-4 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                    >
                      <Check size={18} />
                      Assign {selectedAgents.length} Agent(s)
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            {/* Assignment Notes */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
              <h2 className="text-xl font-bold text-[#0d141b] dark:text-white mb-4">Assignment Notes</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#4c739a] mb-2">Priority Level</label>
                  <select className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Normal</option>
                    <option>High Priority</option>
                    <option>Urgent</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#4c739a] mb-2">Instructions for Agents</label>
                  <textarea 
                    className="w-full h-32 p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Add specific instructions or notes for the assigned agents..."
                    defaultValue="Please focus on highlighting the ocean views and luxury amenities. The owner is motivated to sell quickly."
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#4c739a] mb-2">Deadline for Updates</label>
                  <input 
                    type="date" 
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    defaultValue="2024-04-15"
                  />
                </div>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
              <h2 className="text-xl font-bold text-[#0d141b] dark:text-white mb-4">Quick Stats</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[#4c739a]">Total Available Agents:</span>
                  <span className="font-semibold text-[#0d141b] dark:text-white">{availableAgents.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#4c739a]">Average Agent Rating:</span>
                  <span className="font-semibold text-[#0d141b] dark:text-white">
                    {(availableAgents.reduce((sum, a) => sum + a.rating, 0) / availableAgents.length).toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#4c739a]">Agents with Luxury Specialty:</span>
                  <span className="font-semibold text-[#0d141b] dark:text-white">
                    {availableAgents.filter(a => a.specialty.includes('Luxury')).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#4c739a]">Agents in Same Location:</span>
                  <span className="font-semibold text-[#0d141b] dark:text-white">
                    {availableAgents.filter(a => a.location.includes('CA')).length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignAgentsForm;