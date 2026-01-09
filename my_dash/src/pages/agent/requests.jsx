import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User,
  Mail,
  Phone,
  Home,
  MapPin,
  Briefcase,
  Award,
  FileText,
  Upload,
  X,
  Check,
  Camera,
  Building,
  Globe,
  MessageSquare,
  Calendar,
  Star,
  Shield,
  Send,
  ArrowLeft
} from 'lucide-react';

const AgentApplicationForm = () => {
  const navigate = useNavigate();
  
  // États du formulaire
  const [formData, setFormData] = useState({
    // Informations personnelles
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'France',
    
    // Informations professionnelles
    experienceYears: '',
    currentAgency: '',
    licenseNumber: '',
    specialization: '',
    languages: ['Français'],
    
    // Documents
    cv: null,
    licenseDocument: null,
    idDocument: null,
    photo: null,
    
    // À propos
    about: '',
    motivation: '',
    references: '',
    
    // Conditions
    termsAccepted: false,
    privacyAccepted: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [newLanguage, setNewLanguage] = useState('');

  // Gestion des changements
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Gestion des fichiers
  const handleFileUpload = (field, file) => {
    setFormData(prev => ({
      ...prev,
      [field]: file
    }));
  };

  // Gestion des langues
  const addLanguage = () => {
    if (newLanguage.trim() && !formData.languages.includes(newLanguage.trim())) {
      setFormData(prev => ({
        ...prev,
        languages: [...prev.languages, newLanguage.trim()]
      }));
      setNewLanguage('');
    }
  };

  const removeLanguage = (index) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.filter((_, i) => i !== index)
    }));
  };

  // Validation par étape
  const validateStep = (step) => {
    const newErrors = {};
    
    switch(step) {
      case 1: // Informations personnelles
        if (!formData.firstName.trim()) newErrors.firstName = 'Le prénom est obligatoire';
        if (!formData.lastName.trim()) newErrors.lastName = 'Le nom est obligatoire';
        if (!formData.email.trim()) newErrors.email = 'L\'email est obligatoire';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email invalide';
        if (!formData.phone.trim()) newErrors.phone = 'Le téléphone est obligatoire';
        if (!formData.dateOfBirth) newErrors.dateOfBirth = 'La date de naissance est obligatoire';
        break;
        
      case 2: // Informations professionnelles
        if (!formData.experienceYears) newErrors.experienceYears = 'L\'expérience est obligatoire';
        if (!formData.licenseNumber.trim()) newErrors.licenseNumber = 'Le numéro de carte est obligatoire';
        break;
        
      case 3: // Documents
        if (!formData.cv) newErrors.cv = 'Le CV est obligatoire';
        if (!formData.licenseDocument) newErrors.licenseDocument = 'La carte professionnelle est obligatoire';
        if (!formData.idDocument) newErrors.idDocument = 'La pièce d\'identité est obligatoire';
        break;
        
      case 4: // Conditions
        if (!formData.termsAccepted) newErrors.termsAccepted = 'Vous devez accepter les conditions';
        if (!formData.privacyAccepted) newErrors.privacyAccepted = 'Vous devez accepter la politique de confidentialité';
        break;
    }
    
    return newErrors;
  };

  // Navigation entre les étapes
  const nextStep = () => {
    const stepErrors = validateStep(currentStep);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    
    setErrors({});
    setCurrentStep(prev => Math.min(prev + 1, 5));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  // Soumission finale
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const finalErrors = validateStep(4);
    if (Object.keys(finalErrors).length > 0) {
      setErrors(finalErrors);
      setCurrentStep(4);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulation d'appel API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Demande soumise:', formData);
      alert('Votre demande a été soumise avec succès !\n\nNotre équipe va examiner votre candidature et vous recontactera sous 3-5 jours ouvrés.');
      navigate('/');
      
    } catch (error) {
      console.error('Erreur:', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Composant de fichier upload
  const FileUpload = ({ label, field, accept, required }) => {
    const file = formData[field];
    
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label} {required && '*'}
        </label>
        
        {!file ? (
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-6 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
            <input
              type="file"
              accept={accept}
              onChange={(e) => handleFileUpload(field, e.target.files[0])}
              className="hidden"
              id={`file-${field}`}
            />
            <label htmlFor={`file-${field}`} className="cursor-pointer">
              <div className="w-12 h-12 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                <Upload className="text-gray-400" size={24} />
              </div>
              <p className="text-gray-600 dark:text-gray-400">Cliquez pour télécharger</p>
              <p className="text-sm text-gray-500 mt-1">ou glissez-déposez le fichier</p>
            </label>
          </div>
        ) : (
          <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-800 rounded-lg">
                <Check className="text-green-600 dark:text-green-400" size={20} />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{file.name}</p>
                <p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleFileUpload(field, null)}
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        )}
        
        {errors[field] && (
          <p className="mt-1 text-sm text-red-600">{errors[field]}</p>
        )}
      </div>
    );
  };

  // Barre de progression
  const ProgressBar = () => {
    const steps = [
      { number: 1, label: 'Informations personnelles' },
      { number: 2, label: 'Informations professionnelles' },
      { number: 3, label: 'Documents' },
      { number: 4, label: 'Conditions' },
      { number: 5, label: 'Confirmation' }
    ];

    return (
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                step.number === currentStep
                  ? 'bg-primary text-white border-2 border-primary'
                  : step.number < currentStep
                  ? 'bg-green-100 text-green-600 border-2 border-green-600'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400 border-2 border-gray-300 dark:border-gray-600'
              }`}>
                {step.number < currentStep ? <Check size={20} /> : step.number}
              </div>
              <span className={`text-xs font-medium ${
                step.number === currentStep
                  ? 'text-primary'
                  : step.number < currentStep
                  ? 'text-green-600'
                  : 'text-gray-500'
              }`}>
                Étape {step.number}
              </span>
            </div>
          ))}
        </div>
        
        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 -translate-y-1/2"></div>
          <div 
            className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 transition-all duration-300"
            style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
          ></div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Briefcase className="text-primary" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Devenir Agent Immobilier
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Rejoignez notre réseau d'agents immobiliers certifiés
          </p>
        </div>

        {/* Avantages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { icon: <Shield />, title: 'Confiance', desc: 'Plateforme sécurisée et vérifiée' },
            { icon: <Globe />, title: 'Visibilité', desc: 'Accès à une large clientèle' },
            { icon: <Star />, title: 'Support', desc: 'Formation et accompagnement' }
          ].map((item, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <div className="text-primary">{item.icon}</div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Formulaire */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          {/* Barre de progression */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <ProgressBar />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="p-6">
              {/* Étape 1: Informations personnelles */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                      <User className="text-blue-600 dark:text-blue-400" size={24} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      Informations personnelles
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Prénom */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Prénom *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                            errors.firstName ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                          } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                          placeholder="Votre prénom"
                        />
                      </div>
                      {errors.firstName && (
                        <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
                      )}
                    </div>

                    {/* Nom */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Nom *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                          errors.lastName ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                        } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                        placeholder="Votre nom"
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                            errors.email ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                          } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                          placeholder="votre@email.com"
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                      )}
                    </div>

                    {/* Téléphone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Téléphone *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                            errors.phone ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                          } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                          placeholder="+33 1 23 45 67 89"
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                      )}
                    </div>

                    {/* Date de naissance */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Date de naissance *
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="date"
                          name="dateOfBirth"
                          value={formData.dateOfBirth}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                            errors.dateOfBirth ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                          } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                        />
                      </div>
                      {errors.dateOfBirth && (
                        <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth}</p>
                      )}
                    </div>

                    {/* Adresse */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Adresse
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="Adresse complète"
                        />
                      </div>
                    </div>

                    {/* Ville et Code postal */}
                    <div className="grid grid-cols-2 gap-4 md:col-span-2">
                      <div>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="Ville"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="Code postal"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Étape 2: Informations professionnelles */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                      <Briefcase className="text-green-600 dark:text-green-400" size={24} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      Informations professionnelles
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Années d'expérience */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Années d'expérience en immobilier *
                      </label>
                      <div className="relative">
                        <Award className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="number"
                          name="experienceYears"
                          value={formData.experienceYears}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                            errors.experienceYears ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                          } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                          placeholder="0"
                          min="0"
                        />
                      </div>
                      {errors.experienceYears && (
                        <p className="mt-1 text-sm text-red-600">{errors.experienceYears}</p>
                      )}
                    </div>

                    {/* Agence actuelle */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Agence actuelle (si applicable)
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="text"
                          name="currentAgency"
                          value={formData.currentAgency}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="Nom de l'agence"
                        />
                      </div>
                    </div>

                    {/* Numéro de carte professionnelle */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Numéro de carte professionnelle *
                      </label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="text"
                          name="licenseNumber"
                          value={formData.licenseNumber}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                            errors.licenseNumber ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                          } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                          placeholder="Carte T ou carte CPI"
                        />
                      </div>
                      {errors.licenseNumber && (
                        <p className="mt-1 text-sm text-red-600">{errors.licenseNumber}</p>
                      )}
                    </div>

                    {/* Spécialisation */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Spécialisation
                      </label>
                      <select
                        name="specialization"
                        value={formData.specialization}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Sélectionnez une spécialisation</option>
                        <option value="residential">Résidentiel</option>
                        <option value="commercial">Commercial</option>
                        <option value="luxury">Luxe</option>
                        <option value="new_development">Neuf</option>
                        <option value="property_management">Gestion de biens</option>
                      </select>
                    </div>

                    {/* Langues parlées */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Langues parlées
                      </label>
                      <div className="flex gap-3 mb-3">
                        <input
                          type="text"
                          value={newLanguage}
                          onChange={(e) => setNewLanguage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLanguage())}
                          className="flex-1 px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="Ajouter une langue"
                        />
                        <button
                          type="button"
                          onClick={addLanguage}
                          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                        >
                          Ajouter
                        </button>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {formData.languages.map((language, index) => (
                          <div
                            key={index}
                            className="inline-flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg"
                          >
                            <span className="text-sm text-gray-700 dark:text-gray-300">{language}</span>
                            <button
                              type="button"
                              onClick={() => removeLanguage(index)}
                              className="text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* À propos */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Présentation professionnelle
                      </label>
                      <textarea
                        name="about"
                        value={formData.about}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        placeholder="Parlez-nous de votre parcours et de votre approche..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Étape 3: Documents */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                      <FileText className="text-purple-600 dark:text-purple-400" size={24} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      Documents requis
                    </h2>
                  </div>

                  <div className="space-y-6">
                    {/* Photo de profil */}
                    <div className="text-center">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                        Photo de profil professionnelle
                      </label>
                      <div className="relative w-32 h-32 mx-auto">
                        {formData.photo ? (
                          <>
                            <img
                              src={URL.createObjectURL(formData.photo)}
                              alt="Photo de profil"
                              className="w-full h-full rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-lg"
                            />
                            <button
                              type="button"
                              onClick={() => handleFileUpload('photo', null)}
                              className="absolute top-0 right-0 p-1 bg-red-500 text-white rounded-full"
                            >
                              <X size={14} />
                            </button>
                          </>
                        ) : (
                          <label className="cursor-pointer">
                            <div className="w-full h-full rounded-full bg-gray-100 dark:bg-gray-700 border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                              <Camera className="text-gray-400" size={32} />
                            </div>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileUpload('photo', e.target.files[0])}
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-gray-500">
                        Photo professionnelle en format carré
                      </p>
                    </div>

                    {/* Documents */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FileUpload
                        label="Curriculum Vitae (CV)"
                        field="cv"
                        accept=".pdf,.doc,.docx"
                        required
                      />
                      
                      <FileUpload
                        label="Carte professionnelle"
                        field="licenseDocument"
                        accept=".pdf,.jpg,.jpeg,.png"
                        required
                      />
                      
                      <FileUpload
                        label="Pièce d'identité recto/verso"
                        field="idDocument"
                        accept=".pdf,.jpg,.jpeg,.png"
                        required
                      />
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Autres documents (optionnel)
                        </label>
                        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-6 text-center">
                          <input
                            type="file"
                            multiple
                            className="hidden"
                            id="other-documents"
                          />
                          <label htmlFor="other-documents" className="cursor-pointer">
                            <p className="text-gray-600 dark:text-gray-400">Diplômes, certifications, etc.</p>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Note sur les documents */}
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <p className="text-sm text-blue-700 dark:text-blue-400">
                        📄 Tous les documents doivent être lisibles et valides. 
                        Les formats acceptés sont PDF, JPG, PNG (max 5MB par fichier).
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Étape 4: Conditions */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                      <Shield className="text-yellow-600 dark:text-yellow-400" size={24} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      Conditions générales
                    </h2>
                  </div>

                  <div className="space-y-6">
                    {/* Motivation */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Pourquoi souhaitez-vous rejoindre notre plateforme ? *
                      </label>
                      <textarea
                        name="motivation"
                        value={formData.motivation}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        placeholder="Expliquez vos motivations et ce que vous pouvez apporter..."
                        required
                      />
                    </div>

                    {/* Références */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Références professionnelles (optionnel)
                      </label>
                      <textarea
                        name="references"
                        value={formData.references}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        placeholder="Noms et coordonnées de références..."
                      />
                    </div>

                    {/* Checkboxes conditions */}
                    <div className="space-y-4">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          name="termsAccepted"
                          checked={formData.termsAccepted}
                          onChange={handleChange}
                          className="mt-1 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <div>
                          <span className="font-medium text-gray-900 dark:text-white">
                            J'accepte les conditions générales d'utilisation *
                          </span>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            En cochant cette case, je déclare avoir lu et accepté 
                            les conditions générales d'utilisation de la plateforme.
                          </p>
                        </div>
                      </label>
                      {errors.termsAccepted && (
                        <p className="text-sm text-red-600">{errors.termsAccepted}</p>
                      )}

                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          name="privacyAccepted"
                          checked={formData.privacyAccepted}
                          onChange={handleChange}
                          className="mt-1 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <div>
                          <span className="font-medium text-gray-900 dark:text-white">
                            J'accepte la politique de confidentialité *
                          </span>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            Je consens au traitement de mes données personnelles 
                            conformément à la politique de confidentialité.
                          </p>
                        </div>
                      </label>
                      {errors.privacyAccepted && (
                        <p className="text-sm text-red-600">{errors.privacyAccepted}</p>
                      )}

                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          className="mt-1 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <div>
                          <span className="font-medium text-gray-900 dark:text-white">
                            Je souhaite recevoir les actualités et offres
                          </span>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            Recevez des conseils, formations et opportunités exclusives.
                          </p>
                        </div>
                      </label>
                    </div>

                    {/* Informations sur le processus */}
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                      <h3 className="font-bold text-green-800 dark:text-green-300 mb-2">
                        Processus de validation
                      </h3>
                      <ul className="text-sm text-green-700 dark:text-green-400 space-y-1">
                        <li>• Examen de votre dossier sous 3-5 jours ouvrés</li>
                        <li>• Vérification des documents et références</li>
                        <li>• Entretien téléphonique si nécessaire</li>
                        <li>• Notification par email du résultat</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Étape 5: Confirmation */}
              {currentStep === 5 && (
                <div className="text-center py-8">
                  <div className="w-20 h-20 mx-auto mb-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <Check className="text-green-600 dark:text-green-400" size={40} />
                  </div>
                  
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Demande prête à être soumise !
                  </h2>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto">
                    Vérifiez une dernière fois les informations ci-dessous avant de soumettre votre candidature.
                  </p>

                  {/* Récapitulatif */}
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 mb-8 text-left max-w-2xl mx-auto">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-4">Récapitulatif</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Nom complet</p>
                        <p className="font-medium">{formData.firstName} {formData.lastName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                        <p className="font-medium">{formData.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Expérience</p>
                        <p className="font-medium">{formData.experienceYears} ans</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Carte pro</p>
                        <p className="font-medium">{formData.licenseNumber}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Documents</p>
                        <p className="font-medium">
                          {formData.cv ? '✓ CV' : '✗ CV'} • 
                          {formData.licenseDocument ? ' ✓ Carte pro' : ' ✗ Carte pro'} • 
                          {formData.idDocument ? ' ✓ Pièce identité' : ' ✗ Pièce identité'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg max-w-2xl mx-auto">
                    <p className="text-sm text-blue-700 dark:text-blue-400">
                      💡 Vous recevrez une confirmation par email. Notre équipe examinera 
                      votre dossier et vous recontactera dans les plus brefs délais.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Boutons de navigation */}
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
              <div className="flex justify-between">
                {currentStep > 1 && currentStep < 5 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg font-medium transition-colors flex items-center gap-2"
                  >
                    <ArrowLeft size={20} />
                    Précédent
                  </button>
                )}
                
                {currentStep < 5 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="ml-auto px-8 py-3 bg-primary hover:bg-primary/90 text-black rounded-lg font-medium transition-colors"
                  >
                    Suivant
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="ml-auto px-8 py-3 bg-green-600 hover:bg-green-700 text-black  rounded-lg font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white "></div>
                        Soumission en cours...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Soumettre ma candidature
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Informations supplémentaires */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Des questions ? Contactez-nous à{' '}
            <a href="mailto:agents@immobilierpro.com" className="text-primary hover:underline">
              agents@immobilierpro.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AgentApplicationForm;