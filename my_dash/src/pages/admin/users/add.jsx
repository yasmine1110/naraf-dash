import React, { useState } from 'react';
import { 
  ArrowLeft,
  User,
  Mail,
  Phone,
  Badge,
  ToggleRight,
  Lock,
  Eye,
  EyeOff,
  ChevronDown,
  UserPlus
} from 'lucide-react';

const AddAgentForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    status: 'active',
    password: ''
  });

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulaire soumis:', formData);
    // Logique pour créer l'agent ici
  };

  const handleCancel = () => {
    console.log('Formulaire annulé');
    // Logique pour annuler/retourner
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main dark:text-white font-display min-h-screen p-4 lg:p-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        {/* Header avec bouton retour */}
        <div className="flex items-center gap-4">
          <button 
            onClick={handleCancel}
            className="p-2 rounded-lg text-text-secondary hover:text-text-main hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Add New Agent</h1>
            <p className="text-text-secondary mt-1">Create a new account for a real estate agent.</p>
          </div>
        </div>

        {/* Formulaire */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-[#e7edf3] dark:border-gray-800 shadow-sm">
          <div className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nom complet */}
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-semibold text-text-main dark:text-white mb-2" htmlFor="fullName">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User size={20} className="text-text-secondary" />
                    </div>
                    <input
                      className="block w-full pl-10 pr-3 py-2.5 bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-text-main dark:text-white placeholder:text-text-secondary focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                      id="fullName"
                      placeholder="e.g. Jonathan Doe"
                      required
                      type="text"
                      value={formData.fullName}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="col-span-1">
                  <label className="block text-sm font-semibold text-text-main dark:text-white mb-2" htmlFor="email">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail size={20} className="text-text-secondary" />
                    </div>
                    <input
                      className="block w-full pl-10 pr-3 py-2.5 bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-text-main dark:text-white placeholder:text-text-secondary focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                      id="email"
                      placeholder="e.g. jonathan@estate.com"
                      required
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Téléphone */}
                <div className="col-span-1">
                  <label className="block text-sm font-semibold text-text-main dark:text-white mb-2" htmlFor="phone">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone size={20} className="text-text-secondary" />
                    </div>
                    <input
                      className="block w-full pl-10 pr-3 py-2.5 bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-text-main dark:text-white placeholder:text-text-secondary focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                      id="phone"
                      placeholder="e.g. +1 (555) 000-0000"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Rôle */}
                <div className="col-span-1">
                  <label className="block text-sm font-semibold text-text-main dark:text-white mb-2" htmlFor="role">
                    Role / Position
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Badge size={20} className="text-text-secondary" />
                    </div>
                    <select
                      className="block w-full pl-10 pr-10 py-2.5 bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-text-main dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent appearance-none transition-shadow cursor-pointer"
                      id="role"
                      value={formData.role}
                      onChange={handleInputChange}
                    >
                      <option value="">Select a role...</option>
                      <option value="junior">Junior Agent</option>
                      <option value="senior">Senior Agent</option>
                      <option value="partner">Partner</option>
                      <option value="manager">Managing Partner</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <ChevronDown size={16} className="text-text-secondary" />
                    </div>
                  </div>
                </div>

                {/* Statut */}
                <div className="col-span-1">
                  <label className="block text-sm font-semibold text-text-main dark:text-white mb-2" htmlFor="status">
                    Initial Status
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <ToggleRight size={20} className="text-text-secondary" />
                    </div>
                    <select
                      className="block w-full pl-10 pr-10 py-2.5 bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-text-main dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent appearance-none transition-shadow cursor-pointer"
                      id="status"
                      value={formData.status}
                      onChange={handleInputChange}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="pending">Pending Approval</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <ChevronDown size={16} className="text-text-secondary" />
                    </div>
                  </div>
                </div>

                {/* Mot de passe */}
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-semibold text-text-main dark:text-white mb-2" htmlFor="password">
                    Temporary Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock size={20} className="text-text-secondary" />
                    </div>
                    <input
                      className="block w-full pl-10 pr-10 py-2.5 bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-text-main dark:text-white placeholder:text-text-secondary focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                      id="password"
                      placeholder="Create a strong password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={handleInputChange}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-secondary hover:text-primary transition-colors"
                      onClick={togglePasswordVisibility}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-text-secondary">
                    Must be at least 8 characters long and include numbers and symbols.
                  </p>
                </div>
              </div>

              {/* Boutons d'action */}
              <div className="pt-6 mt-6 border-t border-[#e7edf3] dark:border-gray-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-blue-600 shadow-sm hover:shadow transition-all flex items-center gap-2"
                >
                  <UserPlus size={20} />
                  Create Agent
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAgentForm;