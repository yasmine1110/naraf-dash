import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Save,
  ArrowLeft,
  User,
  Building,
  Mail,
  Phone,
  MapPin,
  ChevronDown
} from 'lucide-react';

const AddClientForm = ({ onAddClient }) => {
  const [newClient, setNewClient] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    address: '',
    type: 'Corporate',
    status: 'active'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewClient(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation basique
    if (!newClient.firstName || !newClient.lastName || !newClient.email) {
      alert("Veuillez remplir les champs obligatoires");
      return;
    }

    // Créer le nouveau client avec un ID et des valeurs par défaut
    const clientToAdd = {
      id: Date.now(), // ID unique basé sur le timestamp
      ...newClient,
      projects: 0,
      totalSpent: "$0",
      lastContact: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    // Appeler la fonction de callback pour ajouter le client
    if (onAddClient) {
      onAddClient(clientToAdd);
    }
    
    // Réinitialiser le formulaire
    setNewClient({
      firstName: '',
      lastName: '',
      company: '',
      email: '',
      phone: '',
      address: '',
      type: 'Corporate',
      status: 'active'
    });
    
    alert("Client ajouté avec succès!");
  };

  return (
    <div className="flex-1 p-4 lg:p-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-[#0d141b] dark:text-white">Add New Client</h1>
            <p className="text-[#4c739a] text-base font-normal mt-1">Register a new client in the system.</p>
          </div>
          <Link
            to="/admin/clients"
            className="flex items-center gap-2 px-4 py-2 text-[#4c739a] hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Clients
          </Link>
        </div>

        {/* Add Client Form */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-lg text-primary">
              <User size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0d141b] dark:text-white">Client Information</h2>
              <p className="text-sm text-[#4c739a]">Fill in the details to register a new client</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Name */}
              <div>
                <label className="block text-sm font-medium text-[#0d141b] dark:text-white mb-2">
                  First Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                  <input
                    type="text"
                    name="firstName"
                    value={newClient.firstName}
                    onChange={handleInputChange}
                    required
                    className="pl-10 w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="John"
                  />
                </div>
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-sm font-medium text-[#0d141b] dark:text-white mb-2">
                  Last Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                  <input
                    type="text"
                    name="lastName"
                    value={newClient.lastName}
                    onChange={handleInputChange}
                    required
                    className="pl-10 w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Doe"
                  />
                </div>
              </div>

              {/* Company */}
              <div>
                <label className="block text-sm font-medium text-[#0d141b] dark:text-white mb-2">
                  Company *
                </label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                  <input
                    type="text"
                    name="company"
                    value={newClient.company}
                    onChange={handleInputChange}
                    required
                    className="pl-10 w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Company Name"
                  />
                </div>
              </div>

              {/* Client Type */}
              <div>
                <label className="block text-sm font-medium text-[#0d141b] dark:text-white mb-2">
                  Client Type
                </label>
                <div className="relative">
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                  <select
                    name="type"
                    value={newClient.type}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                  >
                    <option value="Corporate">Corporate</option>
                    <option value="Startup">Startup</option>
                    <option value="Individual">Individual</option>
                    <option value="Government">Government</option>
                    <option value="Non-Profit">Non-Profit</option>
                  </select>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-[#0d141b] dark:text-white mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                  <input
                    type="email"
                    name="email"
                    value={newClient.email}
                    onChange={handleInputChange}
                    required
                    className="pl-10 w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="client@company.com"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-[#0d141b] dark:text-white mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                  <input
                    type="tel"
                    name="phone"
                    value={newClient.phone}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-[#0d141b] dark:text-white mb-2">
                  Address
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                  <input
                    type="text"
                    name="address"
                    value={newClient.address}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="123 Business Street, City, Country"
                  />
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-[#0d141b] dark:text-white mb-2">
                  Status
                </label>
                <div className="relative">
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                  <select
                    name="status"
                    value={newClient.status}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                  >
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
              <Link
                to="/admin/clients"
                className="px-6 py-3 border border-slate-300 dark:border-slate-600 rounded-lg text-[#0d141b] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="px-6 py-3 bg-primary text-black border rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
              >
                <Save size={20} />
                Add Client
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddClientForm;