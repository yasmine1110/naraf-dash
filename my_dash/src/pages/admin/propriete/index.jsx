import React, { useState, useEffect } from 'react';
import {Link } from 'react-router-dom'
import {
  Search,
  Filter,
  Home,
  ListTodo,
  CheckCircle,
  Clock,
  ShoppingBag,
  Edit,
  Trash2,
  MoreVertical,
  CheckSquare,
  Square,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Plus,
  User,
  Building2,
  FileText
} from 'lucide-react';

const PropertyManagement = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    type: 'all',
    priceRange: 'all'
  });
  const [selectedProperties, setSelectedProperties] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [properties, setProperties] = useState([]);

  const allProperties = [
    {
      id: 1,
      title: 'The Beverly Hills Estate',
      address: '123 Maple Drive, Beverly Hills, CA 90210',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUXKnB2tJsaKKU0I0zfYHcqftOvGvOzcjp5znIQNIq-ZoDK3iFVSBtUeDyL5X86AotObUPG94raVAdnDweAoZ11SgkXY8alrkXFwdMOR9cx9NWh-i6vNz01MZ8b0gtTDKsXA0Ir6MPb3S_PFWU6EN0QuaPA9sYMHBBXHv0n6s5q38T5HsjaUYGT4TM_9XhH7jsZbr_QTxt2NgpWghCDW7Pq8T8Qj1-HMeWoPqErgsEcDeeN0h4etAXYXIte390kkX8aDyNZC-24rI',
      price: '$3,500,000',
      type: 'For Sale',
      agentName: 'Sarah Jenkins',
      agentImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDs4LV4FEN1DTGDWyux6yad6IBCBd38_DG3kMbOOKOtT1m6vLyW7yknSWH0E0vqGa6AQT3nuo9t6wqZZ70ELWQozooKZFltVOKCRkUpqTwdoAUugisEnmc6yqmn2Z-uFYhgvT1tZ9htx6jWWzcFZ-eIULiXOo3MYHlMsrvJ2KGuapCjhpKAJPjr-9l8RVHxIal7_0tQG-nBQOYGNVKQgj7fMkm2X6h2pccG616qd31q7kw4nXcLxxVt9Pdger24feo8unLW-NHdICE',
      agentTitle: 'Senior Agent',
      status: 'pending',
      createdDate: 'Oct 24, 2023',
      details: {
        beds: 5,
        baths: 4,
        sqft: '4,500'
      }
    },
    {
      id: 2,
      title: 'Midtown Modern Loft',
      address: '456 Oak St, New York, NY 10001',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5spltqDriGvF4lO52H_kQm6OWuOOs1vJZV42a7GfKXvJoh-zDGeuZajrowOWqF1Od4lzP0D06fZCyI5cDbIZ2DbTcivUu2WabXpdnOG0OSF290GYQe2YR09lDs0_hEk-FZnqGMkVpTl4e2ugbNbarNXXYpo6qTWSBY1gB9Z1wrYr_ylHx50T5eYE40gSgaxlka6e4hjtI7HI8skQW6mUTRZ1m26jZDOFVdaF6KqJREncLGocoPBKwMdX9gnZQ54Wa6RmnAOzfbsc',
      price: '$4,500/mo',
      type: 'For Rent',
      agentName: 'Mike Ross',
      agentImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzOgtkoHhxZ5RRMFnPDhodCriJdAMJ1PNm4Vd5HazXlTOenanTfmTHfDsWC0W_Qqt8vpsEMGBA4N4KIkCSnt35F7oY6Sm4vyWV9eS4J8SSTPh65pdEB46jjp9N9Dsl-GdEcbJ4tGdsjo4JLrcxDc84Vv2w3s957y9dkVBXjc8FpYHILpNLs5LOJ_7oYWFSK3FaDLxmaJBrbibt_ypruU24cga8PWiSHLwLAKVqIoD23m_pLmMGNNr9jzcVALejzWNTi9en5bRCLX4',
      agentTitle: 'Listing Agent',
      status: 'active',
      createdDate: 'Oct 23, 2023',
      details: {
        beds: 2,
        baths: 2,
        sqft: '1,200'
      }
    },
    {
      id: 3,
      title: 'Oceanview Luxury Villa',
      address: '789 Beach Blvd, Miami, FL 33101',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEiEVwXHHHz7Wl_NT7XzwkGFcsEbR5BayFR_lGBzNLkvP8IMyDdP0qQP3TRNFg5B4ziQ53Z6rwFI3uVDyuRho93Cng6AUV2BDR8TvgawIt3U0bKuukGtNzEZZtWtt886a1G0-RHGMTzEJBCcAn1_9KQJUe8tNwkTV89yLjioc_4HFIbM2etEzZRQi-bRywJWpKarwLaEHMnLSAWcN4e6XGgiOzk2l5s4teb3UvpUhm8YXygdmIYSElTKfBzokJr7gx4Y3kUBC7Tyc',
      price: '$8,900,000',
      type: 'For Sale',
      agentName: 'Jessica Pearson',
      agentImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAE4xBX5hE9gsYn9pHvD-5obAQSH3WjzJ1a7LuvzenKM8JoPLkFiNgAibxrePpwoWqlzynGAzX2exJ4TADthAzDtK1qQ9gLLKeCBdkxZr-D8d9F2EUxfEUX7d8OiQnXpXHpHCDnamDvb8GUIXYvaz98kXuNv_dqIZ_TQ5srsh4Um34gPHsS77TpeCRjst1kv1QY2TdnOwWtaoWPYN6ZE8q7FuRCw4G8aDT5_6ov8yYlJeKApTUxRyTCP0LREG5X1jC3tFY_ubCx9Gc',
      agentTitle: 'Managing Partner',
      status: 'rejected',
      createdDate: 'Oct 22, 2023',
      details: {
        beds: 6,
        baths: 7,
        sqft: '6,200'
      }
    },
    {
      id: 4,
      title: 'Aspen Winter Retreat',
      address: '321 Pine Rd, Aspen, CO 81611',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYgjMRFOgOAapDEToJU6c2oRh9W4h_OvIh1aPnI2ZxBccFZrqxUqsVz0UD8ZllXWZ-NDDvMUz9wF9GkTjXVOGaxIuqT-QhU784RszQHQvnUY7wkcNt8sUEltwp3rVl9Ab-uqO4gUmW4jQ0d29HIF_QkJmh7XkJWI9KSwrXdCeogyBETGSo9rw3KR_SjDjYYzwV5Oe040qIKLNcYQ1Ifek4qaULd8z4IKepv3BcqSUsKFlWOAGkEFb9sHLHGOfo6Y5KZK3z7LkO5pU',
      price: '$2,800,000',
      type: 'For Sale',
      agentName: 'Harvey Specter',
      agentImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8IQgLPHrQbQC0T20lGhq2Os1xdy1xcxcSGUSnxLw7j2aejxF_xQIL30Ec0QrB7jANenv318Cw-tqK3_da7kykELRQJ8wiBY6zI1ZluNPeXKF5Nu6NTM1PKL68T_5XAOhDaaV67W-OUs_oKFsXBtw2j99QWGUhjP5ht6W87cP7vV7Q4CP4hfhNpA4oi0NrXRjSgZ-9l_JBrqFuhg-9bMstwgWe2qlw0Qgq3Rz8IzWdMcwF77kwxO6p_Zund6gBnwc8-458ctlRGR4',
      agentTitle: 'Agent',
      status: 'active',
      createdDate: 'Oct 21, 2023',
      details: {
        beds: 3,
        baths: 3,
        sqft: '2,100'
      }
    },
    {
      id: 5,
      title: 'Downtown Commercial Unit',
      address: '888 Broad St, Seattle, WA 98101',
      image: null,
      price: '$12,000/mo',
      type: 'For Rent',
      agentName: 'John Doe',
      agentImage: null,
      agentTitle: 'Agent',
      status: 'draft',
      createdDate: 'Oct 20, 2023',
      details: {
        type: 'Commercial',
        sqft: '8,000'
      }
    }
  ];

  const stats = [
    { label: 'All Listings', value: '1,240', icon: <ListTodo size={20} />, color: 'blue' },
    { label: 'Active', value: '985', icon: <CheckCircle size={20} />, color: 'green' },
    { label: 'Pending', value: '45', icon: <Clock size={20} />, color: 'yellow' },
    { label: 'Sold/Rented', value: '210', icon: <ShoppingBag size={20} />, color: 'purple' }
  ];

  const statusOptions = [
    { value: 'all', label: 'Status: All' },
    { value: 'active', label: 'Active' },
    { value: 'pending', label: 'Pending' },
    { value: 'sold', label: 'Sold' }
  ];

  const typeOptions = [
    { value: 'all', label: 'Type: All' },
    { value: 'house', label: 'House' },
    { value: 'apartment', label: 'Apartment' },
    { value: 'condo', label: 'Condo' }
  ];

  const priceOptions = [
    { value: 'all', label: 'Price Range' },
    { value: 'under-500k', label: 'Under $500k' },
    { value: '500k-1m', label: '$500k - $1M' },
    { value: 'over-1m', label: '$1M+' }
  ];

  useEffect(() => {
    let filteredProperties = [...allProperties];

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredProperties = filteredProperties.filter(property =>
        property.title.toLowerCase().includes(searchTerm) ||
        property.address.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.status !== 'all') {
      filteredProperties = filteredProperties.filter(property =>
        property.status === filters.status
      );
    }

    setProperties(filteredProperties);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const togglePropertySelection = (id) => {
    setSelectedProperties(prev =>
      prev.includes(id)
        ? prev.filter(propId => propId !== id)
        : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedProperties.length === properties.length && properties.length > 0) {
      setSelectedProperties([]);
    } else {
      setSelectedProperties(properties.map(p => p.id));
    }
  };

  const handleEditProperty = (id) => {
    console.log('Edit property:', id);
  };

  const handleDeleteProperty = (id) => {
    console.log('Delete property:', id);
  };

  const handleBulkEdit = () => {
    console.log('Bulk edit selected properties:', selectedProperties);
  };

  const handleBulkDelete = () => {
    console.log('Bulk delete selected properties:', selectedProperties);
  };

  const handleAddNewProperty = () => {
    console.log('Add new property');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500';
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-500';
      case 'draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'pending':
        return 'Pending Review';
      case 'rejected':
        return 'Rejected';
      case 'draft':
        return 'Draft';
      default:
        return status;
    }
  };

  const getStatusDotColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'pending':
        return 'bg-yellow-500';
      case 'rejected':
        return 'bg-red-500';
      case 'draft':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  const totalPages = Math.ceil(properties.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProperties = properties.slice(startIndex, endIndex);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-main dark:text-white font-display p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Property Listings</h1>
            <p className="text-text-secondary mt-1">Manage and track all property inventory in one place.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 bg-white dark:bg-surface-dark border border-[#e7edf3] dark:border-gray-700 rounded-lg text-sm font-medium text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2"
            >
              <Filter size={20} />
              Filters
            </button>
            <Link to="/admin/propriete/addpropriete"
              
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors shadow-sm flex items-center gap-2"
            >
              <Home size={20} />
              <Plus size={16} />
              Add New Property
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-[#e7edf3] dark:border-gray-800 flex items-center justify-between"
            >
              <div>
                <p className="text-text-secondary text-xs font-semibold uppercase tracking-wider">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-text-main dark:text-white mt-1">
                  {stat.value}
                </p>
              </div>
              <div className={`p-2 ${
                stat.color === 'blue' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' :
                stat.color === 'green' ? 'bg-green-50 dark:bg-green-900/20 text-green-600' :
                stat.color === 'yellow' ? 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600' :
                'bg-purple-50 dark:bg-purple-900/20 text-purple-600'
              } rounded-lg`}>
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Filters Panel */}
        <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-[#e7edf3] dark:border-gray-800 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 text-text-secondary" size={20} />
            <input
              className="w-full pl-10 pr-4 py-2 bg-background-light dark:bg-gray-800 border-none rounded-lg text-sm focus:ring-1 focus:ring-primary"
              placeholder="Search..."
              type="text"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto flex-1 overflow-x-auto pb-2 md:pb-0">
            <select
              className="bg-background-light dark:bg-gray-800 border-none rounded-lg text-sm py-2 px-3 text-text-main dark:text-white min-w-[120px] focus:ring-1 focus:ring-primary cursor-pointer"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <select
              className="bg-background-light dark:bg-gray-800 border-none rounded-lg text-sm py-2 px-3 text-text-main dark:text-white min-w-[120px] focus:ring-1 focus:ring-primary cursor-pointer"
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
            >
              {typeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <select
              className="bg-background-light dark:bg-gray-800 border-none rounded-lg text-sm py-2 px-3 text-text-main dark:text-white min-w-[120px] focus:ring-1 focus:ring-primary cursor-pointer"
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
            >
              {priceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={handleBulkEdit}
              className="p-2 text-text-secondary hover:text-primary transition-colors"
              title="Bulk Edit"
            >
              <FileText size={20} />
            </button>
            <button
              onClick={handleBulkDelete}
              className="p-2 text-text-secondary hover:text-red-500 transition-colors"
              title="Bulk Delete"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        {/* Properties Table */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e7edf3] dark:border-gray-800 shadow-sm overflow-hidden flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-background-light dark:bg-gray-800/50 text-xs text-text-secondary font-semibold uppercase tracking-wider border-b border-[#e7edf3] dark:border-gray-800">
                  <th className="px-6 py-4 w-12 text-center">
                    <button
                      onClick={toggleSelectAll}
                      className="rounded border-gray-300 text-primary focus:ring-primary bg-transparent"
                    >
                      {selectedProperties.length === properties.length && properties.length > 0 ? (
                        <CheckSquare size={18} />
                      ) : (
                        <Square size={18} />
                      )}
                    </button>
                  </th>
                  <th className="px-6 py-4">Property Details</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Agent</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Created Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7edf3] dark:divide-gray-800">
                {currentProperties.map((property) => (
                  <tr
                    key={property.id}
                    className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => togglePropertySelection(property.id)}
                        className="rounded border-gray-300 text-primary focus:ring-primary bg-transparent"
                      >
                        {selectedProperties.includes(property.id) ? (
                          <CheckSquare size={18} />
                        ) : (
                          <Square size={18} />
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-center bg-no-repeat bg-cover rounded-lg w-16 h-16 shadow-sm flex-shrink-0">
                          {property.image ? (
                            <div
                              className="w-full h-full rounded-lg"
                              style={{ backgroundImage: `url("${property.image}")` }}
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center text-gray-400">
                              <ImageIcon size={24} />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-text-main dark:text-white group-hover:text-primary transition-colors cursor-pointer">
                            {property.title}
                          </p>
                          <p className="text-xs text-text-secondary mt-0.5">
                            {property.address}
                          </p>
                          <div className="flex gap-2 mt-1">
                            {property.details.beds && (
                              <span className="text-[10px] bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-text-secondary">
                                {property.details.beds} Beds
                              </span>
                            )}
                            {property.details.baths && (
                              <span className="text-[10px] bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-text-secondary">
                                {property.details.baths} Baths
                              </span>
                            )}
                            <span className="text-[10px] bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-text-secondary">
                              {property.details.sqft} sqft
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-text-main dark:text-white">
                        {property.price}
                      </p>
                      <p className="text-xs text-text-secondary">{property.type}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {property.agentImage ? (
                          <div
                            className="bg-center bg-no-repeat bg-cover rounded-full size-8 ring-1 ring-gray-200 dark:ring-gray-700"
                            style={{ backgroundImage: `url("${property.agentImage}")` }}
                          />
                        ) : (
                          <div className="bg-gray-200 dark:bg-gray-700 rounded-full size-8 flex items-center justify-center text-gray-400 text-xs font-bold">
                            {property.agentName.split(' ').map(n => n[0]).join('')}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium text-text-main dark:text-white">
                            {property.agentName}
                          </p>
                          <p className="text-[10px] text-text-secondary">
                            {property.agentTitle}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadge(
                          property.status
                        )}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${getStatusDotColor(
                            property.status
                          )}`}
                        />
                        {getStatusLabel(property.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary">
                      {property.createdDate}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEditProperty(property.id)}
                          className="p-1.5 text-text-secondary hover:text-primary hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                          title="Edit"
                        >
                          <Edit size={20} />
                        </button>
                        <button
                          onClick={() => handleDeleteProperty(property.id)}
                          className="p-1.5 text-text-secondary hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={20} />
                        </button>
                        <button
                          className="p-1.5 text-text-secondary hover:text-primary hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                          title="More"
                        >
                          <MoreVertical size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t border-[#e7edf3] dark:border-gray-800">
            <div className="flex items-center gap-2">
              <span className="text-sm text-text-secondary">Showing</span>
              <select
                className="bg-background-light dark:bg-gray-800 border-none rounded text-xs py-1 px-2 text-text-main dark:text-white focus:ring-1 focus:ring-primary"
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span className="text-sm text-text-secondary">of {properties.length}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm text-text-secondary hover:bg-background-light dark:hover:bg-gray-800 rounded disabled:opacity-50 flex items-center gap-1"
              >
                <ChevronLeft size={16} />
                Previous
              </button>
              <div className="flex gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = i + 1;
                  if (totalPages > 5 && currentPage > 3) {
                    if (pageNum === 1) {
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className="w-8 h-8 flex items-center justify-center rounded hover:bg-background-light dark:hover:bg-gray-800 text-text-secondary text-sm font-medium"
                        >
                          {pageNum}
                        </button>
                      );
                    }
                    if (pageNum === 2) {
                      return (
                        <span key="ellipsis1" className="w-8 h-8 flex items-center justify-center text-text-secondary">
                          ...
                        </span>
                      );
                    }
                  }
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium ${
                        currentPage === pageNum
                          ? 'bg-primary text-white'
                          : 'hover:bg-background-light dark:hover:bg-gray-800 text-text-secondary'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm text-primary hover:bg-primary/10 rounded font-medium flex items-center gap-1"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyManagement;