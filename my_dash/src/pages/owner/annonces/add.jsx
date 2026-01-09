import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Upload, 
  X, 
  MapPin, 
  Home, 
  DollarSign, 
  Bed, 
  Bath, 
  Square,
  Save,
  ArrowLeft,
  Camera,
  Tag,
  Type,
  FileText,
  Mail,
  Phone
} from 'lucide-react';

const AddAnnouncementForm = () => {
  const navigate = useNavigate();
  
  // État initial du formulaire
  const [formData, setFormData] = useState({
    title: '',
    type: 'vente',
    price: '',
    location: '',
    description: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    images: [],
    features: [],
    contactEmail: '',
    contactPhone: '',
    address: '',
    city: '',
    zipCode: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newFeature, setNewFeature] = useState('');

  // Gestion des changements de champs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Gestion de l'upload des images
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => URL.createObjectURL(file));
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...newImages]
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  // Gestion des caractéristiques
  const addFeature = () => {
    if (newFeature.trim() && !formData.features.includes(newFeature.trim())) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, newFeature.trim()]
      }));
      setNewFeature('');
    }
  };

  const removeFeature = (index) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  // Validation du formulaire
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Le titre est obligatoire';
    if (!formData.price) newErrors.price = 'Le prix est obligatoire';
    if (!formData.location.trim()) newErrors.location = 'La localisation est obligatoire';
    if (!formData.description.trim()) newErrors.description = 'La description est obligatoire';
    if (formData.images.length === 0) newErrors.images = 'Au moins une image est requise';
    if (!formData.contactEmail.trim()) newErrors.contactEmail = 'L\'email est obligatoire';
    if (!formData.address.trim()) newErrors.address = 'L\'adresse est obligatoire';
    if (!formData.city.trim()) newErrors.city = 'La ville est obligatoire';
    
    return newErrors;
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulation d'appel API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Annonce créée:', formData);
      alert('Annonce créée avec succès ! Elle est maintenant en attente de validation.');
      navigate('/admin/announcements'); // Redirection vers la liste
      
    } catch (error) {
      console.error('Erreur:', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Réinitialiser le formulaire
  const handleReset = () => {
    if (window.confirm('Voulez-vous réinitialiser le formulaire ? Toutes les données seront perdues.')) {
      setFormData({
        title: '',
        type: 'vente',
        price: '',
        location: '',
        description: '',
        bedrooms: '',
        bathrooms: '',
        area: '',
        images: [],
        features: [],
        contactEmail: '',
        contactPhone: '',
        address: '',
        city: '',
        zipCode: ''
      });
      setErrors({});
      setNewFeature('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* En-tête */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <ArrowLeft size={24} className="text-gray-600 dark:text-gray-400" />
            </button>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Ajouter une nouvelle annonce
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Remplissez le formulaire ci-dessous pour créer une nouvelle annonce immobilière
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Informations de base */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <Type className="text-blue-600 dark:text-blue-400" size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Informations de base</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Titre */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Titre de l'annonce *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                    errors.title ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                  } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                  placeholder="Ex: Belle villa moderne avec piscine"
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                )}
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Type de transaction *
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.type === 'vente' 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}>
                    <input
                      type="radio"
                      name="type"
                      value="vente"
                      checked={formData.type === 'vente'}
                      onChange={handleChange}
                      className="hidden"
                    />
                    <Home className="mb-2 text-gray-600 dark:text-gray-400" size={24} />
                    <span className="font-medium">Vente</span>
                  </label>
                  
                  <label className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.type === 'location' 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}>
                    <input
                      type="radio"
                      name="type"
                      value="location"
                      checked={formData.type === 'location'}
                      onChange={handleChange}
                      className="hidden"
                    />
                    <Home className="mb-2 text-gray-600 dark:text-gray-400" size={24} />
                    <span className="font-medium">Location</span>
                  </label>
                </div>
              </div>

              {/* Prix */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Prix *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                      errors.price ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                    } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                    placeholder="Ex: 250000"
                  />
                </div>
                <p className="mt-1 text-sm text-gray-500">
                  {formData.type === 'location' ? 'Prix mensuel' : 'Prix de vente'}
                </p>
                {errors.price && (
                  <p className="mt-1 text-sm text-red-600">{errors.price}</p>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Localisation */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                <MapPin className="text-green-600 dark:text-green-400" size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Localisation</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Adresse */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Adresse complète *
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                    errors.address ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                  } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                  placeholder="Numéro, rue, appartement..."
                />
                {errors.address && (
                  <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                )}
              </div>

              {/* Ville */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Ville *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                    errors.city ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                  } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                  placeholder="Ex: Paris"
                />
                {errors.city && (
                  <p className="mt-1 text-sm text-red-600">{errors.city}</p>
                )}
              </div>

              {/* Code postal */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Code postal
                </label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Ex: 75001"
                />
              </div>

              {/* Localisation descriptive */}
              <div className="md:col-span-3">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Localisation descriptive *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-4 text-gray-400" size={20} />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                      errors.location ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                    } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                    placeholder="Ex: Centre-ville, Quartier résidentiel, Proche métro..."
                  />
                </div>
                {errors.location && (
                  <p className="mt-1 text-sm text-red-600">{errors.location}</p>
                )}
              </div>
            </div>
          </div>

          {/* Section 3: Description */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <FileText className="text-purple-600 dark:text-purple-400" size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Description</h2>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description détaillée *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={6}
                className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                  errors.description ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary resize-none`}
                placeholder="Décrivez en détail la propriété : 
• État du bien
• Aménagements
• Environnement
• Atouts principaux
• Informations supplémentaires..."
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description}</p>
              )}
              <p className="mt-2 text-sm text-gray-500">
                {formData.description.length}/2000 caractères
              </p>
            </div>
          </div>

          {/* Section 4: Caractéristiques */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                <Tag className="text-yellow-600 dark:text-yellow-400" size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Caractéristiques</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Chambres */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nombre de chambres
                </label>
                <div className="relative">
                  <Bed className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="number"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="0"
                    min="0"
                  />
                </div>
              </div>

              {/* Salles de bain */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nombre de salles de bain
                </label>
                <div className="relative">
                  <Bath className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="number"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="0"
                    min="0"
                  />
                </div>
              </div>

              {/* Surface */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Surface (m²)
                </label>
                <div className="relative">
                  <Square className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="number"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="0"
                    min="0"
                  />
                </div>
              </div>
            </div>

            {/* Équipements et caractéristiques */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Équipements et caractéristiques
              </label>
              <div className="flex gap-3 mb-4">
                <input
                  type="text"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                  className="flex-1 px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Ex: Piscine, Garage, Climatisation..."
                />
                <button
                  type="button"
                  onClick={addFeature}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Ajouter
                </button>
              </div>
              
              {/* Liste des caractéristiques */}
              <div className="flex flex-wrap gap-2">
                {formData.features.map((feature, index) => (
                  <div
                    key={index}
                    className="inline-flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg"
                  >
                    <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                    <button
                      type="button"
                      onClick={() => removeFeature(index)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
                
                {formData.features.length === 0 && (
                  <p className="text-sm text-gray-500 italic">
                    Aucune caractéristique ajoutée. Cliquez sur "Ajouter" pour en ajouter.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Section 5: Images */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-pink-100 dark:bg-pink-900 rounded-lg">
                <Camera className="text-pink-600 dark:text-pink-400" size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Photos</h2>
            </div>

            <div className="space-y-4">
              <div className={`border-2 ${
                errors.images ? 'border-red-500' : 'border-dashed border-gray-300 dark:border-gray-600'
              } rounded-xl p-8 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors`}>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                    <Upload className="text-gray-400" size={24} />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">
                    Cliquez pour ajouter des photos
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    ou glissez-déposez les fichiers ici
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    Formats supportés : JPG, PNG, WEBP (max 5MB par image)
                  </p>
                </label>
              </div>
              
              {errors.images && (
                <p className="text-sm text-red-600">{errors.images}</p>
              )}

              {/* Aperçu des images */}
              {formData.images.length > 0 && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {formData.images.length} photo(s) ajoutée(s)
                    </p>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, images: [] }))}
                      className="text-sm text-red-600 hover:text-red-700 font-medium"
                    >
                      Tout supprimer
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {formData.images.map((image, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={image}
                          alt={`Annonce ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={14} />
                        </button>
                        <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-xs py-1 px-2 rounded-b-lg">
                          {index === 0 ? '📷 Photo principale' : `Photo ${index + 1}`}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <p className="mt-3 text-sm text-gray-500">
                    💡 Conseil : La première photo sera utilisée comme image principale de l'annonce
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Section 6: Contact */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
                <Mail className="text-indigo-600 dark:text-indigo-400" size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Informations de contact</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email de contact *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="email"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border ${
                      errors.contactEmail ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
                    } rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary`}
                    placeholder="votre@email.com"
                  />
                </div>
                {errors.contactEmail && (
                  <p className="mt-1 text-sm text-red-600">{errors.contactEmail}</p>
                )}
              </div>

              {/* Téléphone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Téléphone de contact
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="tel"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="+33 1 23 45 67 89"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  * Champs obligatoires
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  L'annonce sera soumise pour validation avant publication
                </p>
              </div>
              
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors"
                >
                  Réinitialiser
                </button>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Création en cours...
                    </>
                  ) : (
                    <>
                      <Save size={20} />
                      Créer l'annonce
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>

        {/* Informations supplémentaires */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg">
              <Home className="text-blue-600 dark:text-blue-400" size={20} />
            </div>
            <div>
              <h3 className="font-medium text-blue-800 dark:text-blue-300 mb-1">
                À savoir avant de publier
              </h3>
              <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
                <li>• Les annonces sont vérifiées avant publication (24-48h)</li>
                <li>• Les photos doivent être de bonne qualité et montrer le bien</li>
                <li>• Le prix doit être cohérent avec le marché local</li>
                <li>• Vous recevrez une notification lorsque l'annonce sera validée</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAnnouncementForm;