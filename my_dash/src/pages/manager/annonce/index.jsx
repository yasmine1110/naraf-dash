// PublishedAnnouncements.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search,
  Filter,
  Home,
  MapPin,
  DollarSign,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  User,
  Eye,
  MoreVertical,
  Edit,
  Trash2,
  Tag,
  BarChart
} from 'lucide-react';

const PublishedAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "Modern Villa with Ocean View",
      propertyType: "Villa",
      price: "$1,200,000",
      location: "Malibu, CA",
      status: "published",
      publishDate: "2024-03-15",
      views: 1245,
      inquiries: 28,
      agentsAccepted: 3,
      featured: true,
      images: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"]
    },
    {
      id: 2,
      title: "Downtown Luxury Penthouse",
      propertyType: "Apartment",
      price: "$850,000",
      location: "Manhattan, NY",
      status: "pending",
      publishDate: "2024-03-18",
      views: 876,
      inquiries: 15,
      agentsAccepted: 1,
      featured: false,
      images: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"]
    },
    {
      id: 3,
      title: "Mountain Retreat Cabin",
      propertyType: "Cabin",
      price: "$450,000",
      location: "Aspen, CO",
      status: "published",
      publishDate: "2024-03-10",
      views: 1543,
      inquiries: 42,
      agentsAccepted: 5,
      featured: true,
      images: ["https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"]
    },
    {
      id: 4,
      title: "Urban Studio Loft",
      propertyType: "Studio",
      price: "$350,000",
      location: "Brooklyn, NY",
      status: "rejected",
      publishDate: "2024-03-05",
      views: 542,
      inquiries: 8,
      agentsAccepted: 0,
      featured: false,
      images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"]
    },
    {
      id: 5,
      title: "Family Home in Suburb",
      propertyType: "House",
      price: "$750,000",
      location: "Austin, TX",
      status: "published",
      publishDate: "2024-03-20",
      views: 932,
      inquiries: 21,
      agentsAccepted: 2,
      featured: false,
      images: ["https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"]
    },
    {
      id: 6,
      title: "Beachfront Luxury Villa",
      propertyType: "Villa",
      price: "$2,500,000",
      location: "Miami, FL",
      status: "draft",
      publishDate: "2024-03-22",
      views: 210,
      inquiries: 3,
      agentsAccepted: 0,
      featured: false,
      images: ["https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"]
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [propertyTypeFilter, setPropertyTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const getStatusBadge = (status) => {
    const statusConfig = {
      published: { color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: CheckCircle },
      pending: { color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400", icon: Clock },
      rejected: { color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: XCircle },
      draft: { color: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400", icon: Clock }
    };
    
    const config = statusConfig[status] || statusConfig.draft;
    const Icon = config.icon;
    
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
        <Icon size={12} />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this announcement?")) {
      setAnnouncements(announcements.filter(ann => ann.id !== id));
    }
  };

  const filteredAnnouncements = announcements.filter(ann => {
    const matchesSearch = 
      ann.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ann.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || ann.status === statusFilter;
    const matchesType = propertyTypeFilter === "all" || ann.propertyType === propertyTypeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  }).sort((a, b) => {
    switch(sortBy) {
      case "newest":
        return new Date(b.publishDate) - new Date(a.publishDate);
      case "oldest":
        return new Date(a.publishDate) - new Date(b.publishDate);
      case "views":
        return b.views - a.views;
      case "inquiries":
        return b.inquiries - a.inquiries;
      default:
        return 0;
    }
  });

  return (
    <div className="flex-1 p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-[#0d141b] dark:text-white">Published Announcements</h1>
            <p className="text-[#4c739a] text-base font-normal mt-1">Manage and monitor your property announcements</p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/announcements/new"
              className="px-4 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              + New Announcement
            </Link>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#4c739a] mb-1">Total Announcements</p>
                <p className="text-3xl font-bold text-[#0d141b] dark:text-white">{announcements.length}</p>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <Home className="text-primary" size={24} />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#4c739a] mb-1">Published</p>
                <p className="text-3xl font-bold text-[#0d141b] dark:text-white">
                  {announcements.filter(a => a.status === 'published').length}
                </p>
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <CheckCircle className="text-green-500" size={24} />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#4c739a] mb-1">Total Views</p>
                <p className="text-3xl font-bold text-[#0d141b] dark:text-white">
                  {announcements.reduce((sum, a) => sum + a.views, 0).toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <Eye className="text-purple-500" size={24} />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#4c739a] mb-1">Total Inquiries</p>
                <p className="text-3xl font-bold text-[#0d141b] dark:text-white">
                  {announcements.reduce((sum, a) => sum + a.inquiries, 0)}
                </p>
              </div>
              <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <BarChart className="text-orange-500" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
              <input 
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-[#4c739a]"
                placeholder="Search announcements..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
              <option value="draft">Draft</option>
            </select>
            
            <select 
              value={propertyTypeFilter}
              onChange={(e) => setPropertyTypeFilter(e.target.value)}
              className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
              <option value="Cabin">Cabin</option>
              <option value="Studio">Studio</option>
              <option value="House">House</option>
            </select>
            
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="views">Most Views</option>
              <option value="inquiries">Most Inquiries</option>
            </select>
            
            <button className="px-4 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
              <Filter size={20} />
              Apply Filters
            </button>
          </div>
        </div>

        {/* Announcements Table */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#4c739a] uppercase tracking-wider">Property</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#4c739a] uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#4c739a] uppercase tracking-wider">Agents</th>
                  <th className="px6 py-4 text-left text-xs font-semibold text-[#4c739a] uppercase tracking-wider">Performance</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#4c739a] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredAnnouncements.map((ann) => (
                  <tr key={ann.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                          <img 
                            src={ann.images[0]} 
                            alt={ann.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            {ann.featured && (
                              <span className="px-2 py-0.5 bg-primary text-white text-xs font-bold rounded-full">
                                FEATURED
                              </span>
                            )}
                            <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-primary text-xs font-medium rounded-full">
                              {ann.propertyType}
                            </span>
                          </div>
                          <h4 className="font-bold text-[#0d141b] dark:text-white truncate">{ann.title}</h4>
                          <div className="flex items-center gap-1 text-sm text-[#4c739a] mt-1">
                            <MapPin size={12} />
                            {ann.location}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <DollarSign size={14} className="text-green-500" />
                            <span className="font-semibold text-[#0d141b] dark:text-white">{ann.price}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-2">
                        {getStatusBadge(ann.status)}
                        <div className="flex items-center gap-1 text-xs text-[#4c739a]">
                          <Calendar size={10} />
                          Published: {new Date(ann.publishDate).toLocaleDateString()}
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <div className="flex -space-x-2">
                            {[...Array(Math.min(ann.agentsAccepted, 3))].map((_, i) => (
                              <div key={i} className="w-8 h-8 rounded-full bg-primary/20 border-2 border-white dark:border-slate-900 flex items-center justify-center">
                                <User size={14} className="text-primary" />
                              </div>
                            ))}
                          </div>
                          <span className="text-sm font-medium text-[#0d141b] dark:text-white">
                            {ann.agentsAccepted} accepted
                          </span>
                        </div>
                        <Link
                          to={`/announcements/${ann.id}/assign-agents`}
                          className="inline-flex items-center gap-1 text-sm text-primary hover:text-primary/80 font-medium"
                        >
                          <User size={14} />
                          {ann.agentsAccepted > 0 ? 'Manage Agents' : 'Assign Agents'}
                        </Link>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[#4c739a]">Views:</span>
                          <span className="font-medium text-[#0d141b] dark:text-white">{ann.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[#4c739a]">Inquiries:</span>
                          <span className="font-medium text-[#0d141b] dark:text-white">{ann.inquiries}</span>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/announcements/${ann.id}/edit`}
                          className="p-2 text-[#4c739a] hover:text-primary hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit size={18} />
                        </Link>
                        
                        <Link
                          to={`/announcements/${ann.id}`}
                          className="p-2 text-[#4c739a] hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye size={18} />
                        </Link>
                        
                        <button
                          onClick={() => handleDelete(ann.id)}
                          className="p-2 text-[#4c739a] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                        
                        <div className="relative group">
                          <button className="p-2 text-[#4c739a] hover:text-[#0d141b] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                            <MoreVertical size={18} />
                          </button>
                          <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                            <div className="py-1">
                              <button className="w-full text-left px-4 py-2 text-sm text-[#4c739a] hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-[#0d141b] dark:hover:text-white">
                                Duplicate Announcement
                              </button>
                              <button className="w-full text-left px-4 py-2 text-sm text-[#4c739a] hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-[#0d141b] dark:hover:text-white">
                                Change Status
                              </button>
                              <button className="w-full text-left px-4 py-2 text-sm text-[#4c739a] hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-[#0d141b] dark:hover:text-white">
                                View Statistics
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Empty State */}
          {filteredAnnouncements.length === 0 && (
            <div className="text-center py-12">
              <Home className="mx-auto text-slate-300 dark:text-slate-700" size={64} />
              <h3 className="mt-4 text-lg font-semibold text-[#0d141b] dark:text-white">No announcements found</h3>
              <p className="mt-2 text-[#4c739a]">Try adjusting your search or filters</p>
            </div>
          )}

          
        </div>
      </div>
    </div>
  );
};

export default PublishedAnnouncements;