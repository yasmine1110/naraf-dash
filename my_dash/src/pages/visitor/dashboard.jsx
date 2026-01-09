import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search,
  Filter,
  Home,
  MapPin,
  Bed,
  Bath,
  Square,
  Heart,
  Eye,
  DollarSign,
  Star,
  Calendar,
  ChevronDown
} from 'lucide-react';

const PropertyListings = () => {
  const [properties] = useState([
    {
      id: 1,
      title: "Modern Villa with Pool",
      price: "$850,000",
      location: "Beverly Hills, CA",
      type: "Villa",
      bedrooms: 5,
      bathrooms: 4,
      area: "3,200 sqft",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 42,
      listedDate: "2 days ago",
      featured: true
    },
    {
      id: 2,
      title: "Downtown Luxury Apartment",
      price: "$1,200/month",
      location: "Manhattan, NY",
      type: "Apartment",
      bedrooms: 2,
      bathrooms: 2,
      area: "1,200 sqft",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: 4.5,
      reviews: 28,
      listedDate: "1 week ago",
      featured: false
    },
    {
      id: 3,
      title: "Seaside Beach House",
      price: "$1,500,000",
      location: "Miami, FL",
      type: "Beach House",
      bedrooms: 4,
      bathrooms: 3,
      area: "2,800 sqft",
      image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 56,
      listedDate: "3 days ago",
      featured: true
    },
    {
      id: 4,
      title: "Mountain View Cabin",
      price: "$650,000",
      location: "Aspen, CO",
      type: "Cabin",
      bedrooms: 3,
      bathrooms: 2,
      area: "1,800 sqft",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviews: 31,
      listedDate: "2 weeks ago",
      featured: false
    },
    {
      id: 5,
      title: "Urban Loft Studio",
      price: "$900/month",
      location: "Chicago, IL",
      type: "Studio",
      bedrooms: 1,
      bathrooms: 1,
      area: "800 sqft",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: 4.3,
      reviews: 19,
      listedDate: "5 days ago",
      featured: false
    },
    {
      id: 6,
      title: "Family Suburban Home",
      price: "$750,000",
      location: "Austin, TX",
      type: "Family Home",
      bedrooms: 4,
      bathrooms: 3,
      area: "2,500 sqft",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: 4.6,
      reviews: 37,
      listedDate: "1 day ago",
      featured: true
    }
  ]);

  const [favorites, setFavorites] = useState([1, 3]);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");

  const toggleFavorite = (propertyId) => {
    setFavorites(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const filteredProperties = properties.filter(property => {
    const matchesSearch = 
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === "all" || property.type === typeFilter;
    
    const matchesPrice = priceFilter === "all" || 
      (priceFilter === "under500k" && parseFloat(property.price.replace(/[$,]/g, '')) < 500000) ||
      (priceFilter === "500k-1m" && parseFloat(property.price.replace(/[$,]/g, '')) >= 500000 && 
       parseFloat(property.price.replace(/[$,]/g, '')) <= 1000000) ||
      (priceFilter === "over1m" && parseFloat(property.price.replace(/[$,]/g, '')) > 1000000);
    
    return matchesSearch && matchesType && matchesPrice;
  });

  return (
    <div className="flex-1 p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-[#0d141b] dark:text-white">Property Listings</h1>
            <p className="text-[#4c739a] text-base font-normal mt-1">Browse and discover available properties.</p>
          </div>
          <div className="text-sm text-[#4c739a] bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg">
            {filteredProperties.length} properties found
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
              <input 
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-[#4c739a]"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
              <select 
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer appearance-none"
              >
                <option value="all">All Types</option>
                <option value="Villa">Villa</option>
                <option value="Apartment">Apartment</option>
                <option value="Beach House">Beach House</option>
                <option value="Cabin">Cabin</option>
                <option value="Studio">Studio</option>
                <option value="Family Home">Family Home</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
            </div>
            
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
              <select 
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer appearance-none"
              >
                <option value="all">All Prices</option>
                <option value="under500k">Under $500K</option>
                <option value="500k-1m">$500K - $1M</option>
                <option value="over1m">Over $1M</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
            </div>
            
            <button className="px-4 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
              <Filter size={20} />
              Apply Filters
            </button>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <div key={property.id} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden group hover:shadow-xl transition-all duration-300">
              {/* Property Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {property.featured && (
                  <div className="absolute top-3 left-3 px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">
                    FEATURED
                  </div>
                )}
                <button 
                  onClick={() => toggleFavorite(property.id)}
                  className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-800/90 rounded-full hover:bg-white dark:hover:bg-slate-700 transition-colors"
                >
                  <Heart 
                    size={20} 
                    className={favorites.includes(property.id) ? "fill-red-500 text-red-500" : "text-gray-400"}
                  />
                </button>
              </div>

              {/* Property Details */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#0d141b] dark:text-white group-hover:text-primary transition-colors">
                      {property.title}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-[#4c739a] mt-1">
                      <MapPin size={14} />
                      {property.location}
                    </div>
                  </div>
                  <div className="text-xl font-bold text-primary">
                    {property.price}
                  </div>
                </div>

                {/* Property Features */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 dark:border-slate-800 my-4">
                  <div className="flex flex-col items-center">
                    <Bed size={20} className="text-[#4c739a] mb-1" />
                    <span className="text-sm font-medium text-[#0d141b] dark:text-white">{property.bedrooms}</span>
                    <span className="text-xs text-[#4c739a]">Beds</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Bath size={20} className="text-[#4c739a] mb-1" />
                    <span className="text-sm font-medium text-[#0d141b] dark:text-white">{property.bathrooms}</span>
                    <span className="text-xs text-[#4c739a]">Baths</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Square size={20} className="text-[#4c739a] mb-1" />
                    <span className="text-sm font-medium text-[#0d141b] dark:text-white">{property.area}</span>
                    <span className="text-xs text-[#4c739a]">Area</span>
                  </div>
                </div>

                {/* Rating and Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star size={16} className="text-yellow-500 fill-current" />
                      <span className="text-sm font-medium text-[#0d141b] dark:text-white">{property.rating}</span>
                    </div>
                    <span className="text-sm text-[#4c739a]">({property.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#4c739a] flex items-center gap-1">
                      <Calendar size={12} />
                      {property.listedDate}
                    </span>
                  </div>
                </div>

                {/* View Details Button */}
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Link
                    to={`/properties/${property.id}`}
                    className="w-full px-4 py-2.5 bg-primary hover:bg-primary/90  rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Eye size={18} />
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
       
      </div>
    </div>
  );
};

export default PropertyListings;