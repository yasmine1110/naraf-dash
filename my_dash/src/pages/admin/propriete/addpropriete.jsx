import React, { useState } from 'react';
import {
  ArrowLeft,
  Home,
  MapPin,
  DollarSign,
  Bed,
  Bath,
  Maximize,
  Image as ImageIcon,
  Tag,
  Star,
  CheckCircle,
  Plus,
  X,
  Save,
  Trash2,
  Upload,
  Building,
  Calendar,
  User,
  Check,
  ChevronDown,
  Globe
} from 'lucide-react';

const AddPropriete = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    price: '',
    type: 'appartement',
    bedrooms: '',
    bathrooms: '',
    area: '',
    year: new Date().getFullYear().toString(),
    images: [],
    features: [],
    agentName: '',
    agentPhone: '',
    status: 'available',
    tag: '',
    rating: '4.5'
  });

  const [imageFiles, setImageFiles] = useState([]);

  const propertyTypes = [
    { value: 'appartement', label: 'Appartement' },
    { value: 'maison', label: 'Maison' },
    { value: 'villa', label: 'Villa' },
    { value: 'studio', label: 'Studio' },
    { value: 'duplex', label: 'Duplex' },
    { value: 'loft', label: 'Loft' }
  ];

  const statusOptions = [
    { value: 'available', label: 'Disponible' },
    { value: 'sold', label: 'Vendu' },
    { value: 'rented', label: 'Loué' },
    { value: 'pending', label: 'En attente' }
  ];

  const tags = ['Nouveauté', 'Coup de cœur', 'Exclusif', 'Premium', 'Bon plan'];

  const featuresList = [
    'Piscine', 'Jardin', 'Garage', 'Terrasse', 'Balcon', 'Climatisation',
    'Ascenseur', 'Sécurité', 'Domotique', 'Meublé', 'Vue mer', 'Neuf',
    'Cuisine équipée', 'Buanderie', 'Alarme', 'Parking', 'Internet',
    'Gym', 'Spa', 'Tennis', 'Domaine privé', 'Vue jardin', 'Cave'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFeatureToggle = (feature) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles(prev => [...prev, ...files]);
    
    const imageUrls = files.map(file => URL.createObjectURL(file));
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...imageUrls]
    }));
  };

  const removeImage = (index) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index));
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Propriété à ajouter:', formData);
    console.log('Fichiers images:', imageFiles);
    // Logique pour enregistrer la propriété
    alert('Propriété ajoutée avec succès!');
  };

  const handleReset = () => {
    setFormData({
      title: '',
      description: '',
      location: '',
      price: '',
      type: 'appartement',
      bedrooms: '',
      bathrooms: '',
      area: '',
      year: new Date().getFullYear().toString(),
      images: [],
      features: [],
      agentName: '',
      agentPhone: '',
      status: 'available',
      tag: '',
      rating: '4.5'
    });
    setImageFiles([]);
  };

  const formatCurrency = (value) => {
    if (!value) return '';
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <button className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Ajouter une nouvelle propriété</h1>
              <p className="text-gray-600">Remplissez le formulaire pour publier votre bien</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <form onSubmit={handleSubmit} className="p-6 md:p-8">
            <div className="space-y-8">
              {/* Informations de base */}
              <div className="border-b pb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <Home className="mr-2 text-blue-600" size={24} />
                  Informations de base
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Titre de l'annonce *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="Ex: Villa Moderne avec Piscine"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type de bien *
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
                      required
                    >
                      {propertyTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Localisation *
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3.5 text-gray-400" size={20} />
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="Ex: Cocody, Abidjan"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Année de construction
                    </label>
                    <input
                      type="number"
                      name="year"
                      value={formData.year}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="2024"
                      min="1900"
                      max={new Date().getFullYear()}
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description détaillée
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                    placeholder="Décrivez votre propriété en détail..."
                  />
                </div>
              </div>

              {/* Caractéristiques */}
              <div className="border-b pb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <Building className="mr-2 text-blue-600" size={24} />
                  Caractéristiques
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Bed className="inline mr-1" size={16} />
                      Chambres
                    </label>
                    <input
                      type="number"
                      name="bedrooms"
                      value={formData.bedrooms}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="4"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Bath className="inline mr-1" size={16} />
                      Salles de bain
                    </label>
                    <input
                      type="number"
                      name="bathrooms"
                      value={formData.bathrooms}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="3"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Maximize className="inline mr-1" size={16} />
                      Surface (m²)
                    </label>
                    <input
                      type="number"
                      name="area"
                      value={formData.area}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="250"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prix (FCFA) *
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="450000"
                        required
                      />
                    </div>
                    {formData.price && (
                      <p className="text-sm text-green-600 mt-1">
                        {formatCurrency(formData.price)}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Images */}
              <div className="border-b pb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <ImageIcon className="mr-2 text-blue-600" size={24} />
                  Photos
                </h2>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Télécharger des photos
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                      <p className="text-gray-600">Cliquez pour télécharger ou glissez-déposez</p>
                      <p className="text-sm text-gray-500 mt-1">PNG, JPG, JPEG (max 5MB)</p>
                    </label>
                  </div>
                </div>

                {formData.images.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">
                      Photos téléchargées ({formData.images.length})
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {formData.images.map((image, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={image}
                            alt={`Propriété ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Caractéristiques supplémentaires */}
              <div className="border-b pb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <CheckCircle className="mr-2 text-blue-600" size={24} />
                  Caractéristiques supplémentaires
                </h2>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Sélectionnez les caractéristiques
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {featuresList.map(feature => (
                      <button
                        key={feature}
                        type="button"
                        onClick={() => handleFeatureToggle(feature)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                          formData.features.includes(feature)
                            ? 'bg-blue-600 text-white shadow-lg'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
                        }`}
                      >
                        {formData.features.includes(feature) ? (
                          <Check className="inline mr-1" size={12} />
                        ) : (
                          <Plus className="inline mr-1" size={12} />
                        )}
                        {feature}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Statut *
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
                      required
                    >
                      {statusOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tag (optionnel)
                    </label>
                    <select
                      name="tag"
                      value={formData.tag}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
                    >
                      <option value="">Sélectionner un tag</option>
                      {tags.map(tag => (
                        <option key={tag} value={tag}>
                          {tag}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Note (sur 5)
                    </label>
                    <div className="relative">
                      <Star className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input
                        type="number"
                        name="rating"
                        value={formData.rating}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="4.5"
                        min="0"
                        max="5"
                        step="0.1"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom de l'agent
                    </label>
                    <input
                      type="text"
                      name="agentName"
                      value={formData.agentName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="Nom de l'agent"
                    />
                  </div>
                </div>
              </div>

              {/* Boutons d'action */}
              <div className="flex flex-col sm:flex-row gap-4 justify-end pt-6">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 size={20} />
                  Supprimer
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                  <Save size={20} />
                  Enregistrer la propriété
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPropriete;