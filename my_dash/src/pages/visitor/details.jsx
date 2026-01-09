import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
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
  ChevronDown,
  User,
  Mail,
  Phone,
  MessageSquare,
  Send,
  Share2,
  Printer,
  Download,
  Check,
  X
} from 'lucide-react';

// Composant de formulaire de commentaire séparé
const CommentForm = ({ propertyId, onCommentSubmit }) => {
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!comment.trim() || !name.trim() || !email.trim()) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    setSubmitting(true);
    
    // Simulation d'envoi au backend
    try {
      const newComment = {
        propertyId,
        name,
        email,
        comment,
        rating,
        date: new Date().toISOString(),
        status: 'pending' // En attente de modération
      };
      
      // Appel à l'API
      await onCommentSubmit(newComment);
      
      // Réinitialisation du formulaire
      setComment('');
      setName('');
      setEmail('');
      setRating(5);
      setSuccess(true);
      
      // Masquer le message de succès après 3 secondes
      setTimeout(() => setSuccess(false), 3000);
      
    } catch (error) {
      console.error('Erreur lors de l\'envoi du commentaire:', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
        <MessageSquare className="inline-block mr-2" size={24} />
        Laisser un commentaire
      </h3>
      
      {success && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-800 rounded-full">
              <Check className="text-green-600 dark:text-green-300" size={20} />
            </div>
            <div>
              <p className="font-medium text-green-800 dark:text-green-300">
                Commentaire envoyé avec succès !
              </p>
              <p className="text-sm text-green-700 dark:text-green-400">
                Votre commentaire est en attente de modération.
              </p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Note */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Note attribuée *
          </label>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="text-2xl focus:outline-none"
              >
                {star <= rating ? (
                  <Star className="text-yellow-500 fill-current" />
                ) : (
                  <Star className="text-gray-300 dark:text-gray-600" />
                )}
              </button>
            ))}
            <span className="ml-3 text-lg font-semibold text-gray-900 dark:text-white">
              {rating}.0/5.0
            </span>
          </div>
        </div>

        {/* Nom */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Votre nom *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Votre nom complet"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Votre email *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="votre@email.com"
              required
            />
          </div>
        </div>

        {/* Commentaire */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Votre commentaire *
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={5}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Partagez votre expérience avec cette propriété..."
            required
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-gray-500">
              {comment.length}/500 caractères
            </span>
            <span className="text-xs text-gray-500">
              * Champs obligatoires
            </span>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 px-6 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Envoi en cours...
              </>
            ) : (
              <>
                <Send size={20} />
                Envoyer le commentaire
              </>
            )}
          </button>
          
          <button
            type="button"
            onClick={() => {
              setComment('');
              setName('');
              setEmail('');
              setRating(5);
            }}
            className="px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <X size={20} />
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
};

// Composant d'affichage des commentaires existants
const CommentsSection = ({ comments, propertyId }) => {
  const [showAll, setShowAll] = useState(false);
  const displayedComments = showAll ? comments : comments.slice(0, 3);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          Commentaires ({comments.length})
        </h3>
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-primary hover:text-primary/80 font-medium text-sm"
        >
          {showAll ? 'Voir moins' : 'Voir tous'}
        </button>
      </div>

      {comments.length === 0 ? (
        <div className="text-center py-8">
          <MessageSquare className="mx-auto text-gray-300 dark:text-gray-600 mb-3" size={48} />
          <p className="text-gray-500 dark:text-gray-400">
            Soyez le premier à commenter cette propriété !
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {displayedComments.map((comment, index) => (
            <div 
              key={index} 
              className="pb-6 border-b border-gray-100 dark:border-gray-700 last:border-0 last:pb-0"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold">
                    {comment.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {comment.name}
                    </h4>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={14}
                            className={star <= comment.rating ? "text-yellow-500 fill-current" : "text-gray-300 dark:text-gray-600"}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(comment.date).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                  </div>
                </div>
                {comment.status === 'pending' && (
                  <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs font-medium rounded">
                    En attente
                  </span>
                )}
              </div>
              
              <p className="text-gray-700 dark:text-gray-300">
                {comment.comment}
              </p>
              
              {comment.reply && (
                <div className="mt-4 ml-10 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs">
                      A
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Agent immobilier
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    {comment.reply}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Composant principal de détails de propriété
const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [comments, setComments] = useState([
    {
      id: 1,
      propertyId: id,
      name: "Jean Dupont",
      email: "jean@email.com",
      comment: "Superbe propriété, très bien entretenue. L'agence a été très professionnelle tout au long du processus.",
      rating: 5,
      date: "2024-01-15T10:30:00Z",
      status: "approved",
      reply: "Merci pour votre commentaire Jean ! Nous sommes ravis que vous ayez apprécié notre service."
    },
    {
      id: 2,
      propertyId: id,
      name: "Marie Martin",
      email: "marie@email.com",
      comment: "Belle maison mais le jardin nécessite un peu d'entretien. Prix un peu élevé pour le quartier.",
      rating: 3,
      date: "2024-01-10T14:20:00Z",
      status: "approved"
    },
    {
      id: 3,
      propertyId: id,
      name: "Pierre Leroy",
      email: "pierre@email.com",
      comment: "Très bon rapport qualité-prix. La rénovation a été bien faite. Je recommande !",
      rating: 4,
      date: "2024-01-05T09:15:00Z",
      status: "approved"
    }
  ]);
  const [loading, setLoading] = useState(true);

  // Fonction pour soumettre un nouveau commentaire
  const handleCommentSubmit = async (newComment) => {
    // Simulation d'appel API
    return new Promise((resolve) => {
      setTimeout(() => {
        const commentWithId = {
          ...newComment,
          id: comments.length + 1
        };
        setComments(prev => [commentWithId, ...prev]);
        resolve();
      }, 1000);
    });
  };

  // Actions de partage
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property?.title,
        text: `Découvrez cette propriété : ${property?.title}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Lien copié dans le presse-papier !');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Logique de téléchargement
    alert('Fiche propriété téléchargée');
  };

  // Récupération des données de la propriété (simulée)
  React.useEffect(() => {
    // Simulation de chargement
    setTimeout(() => {
      setProperty({
        id: parseInt(id),
        title: "Modern Villa with Pool",
        price: "$850,000",
        location: "Beverly Hills, CA",
        type: "Villa",
        bedrooms: 5,
        bathrooms: 4,
        area: "3,200 sqft",
        description: "Magnifique villa moderne avec piscine à débordement, située dans un quartier résidentiel calme. La propriété dispose d'un grand salon lumineux, d'une cuisine équipée haut de gamme, de 5 chambres dont une suite parentale, et d'un bureau. Le jardin paysagé avec terrasse et barbecue offre un espace de détente exceptionnel.",
        features: [
          "Piscine chauffée",
          "Garage 2 places",
          "Climatisation",
          "Système de sécurité",
          "Cuisine équipée",
          "Jardin paysagé",
          "Terrasse en bois",
          "Home cinéma"
        ],
        images: [
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
        ],
        agent: {
          name: "Sarah Johnson",
          phone: "+1 555 123 4567",
          email: "sarah@realestate.com",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
        },
        rating: 4.8,
        reviews: 42,
        listedDate: "2 days ago",
        featured: true
      });
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <div className="flex-1 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Chargement des détails...</p>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="flex-1 p-8 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Propriété non trouvée
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            La propriété que vous recherchez n'existe pas.
          </p>
          <Link
            to="/properties"
            className="inline-block mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
          >
            Retour aux annonces
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto">
        {/* En-tête avec actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
              {property.title}
            </h1>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-2 text-primary font-medium">
                <MapPin size={18} />
                {property.location}
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Calendar size={16} />
                Publiée {property.listedDate}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="p-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Partager"
            >
              <Share2 size={20} />
            </button>
            <button
              onClick={handlePrint}
              className="p-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Imprimer"
            >
              <Printer size={20} />
            </button>
            <button
              onClick={handleDownload}
              className="p-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Télécharger"
            >
              <Download size={20} />
            </button>
            <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Contacter l'agent
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-8">
            {/* Galerie d'images */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="relative h-96">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                {property.featured && (
                  <div className="absolute top-4 left-4 px-4 py-2 bg-primary text-white font-bold rounded-full">
                    EN VEDETTE
                  </div>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2 p-4">
                {property.images.slice(1).map((img, index) => (
                  <div key={index} className="h-32 overflow-hidden rounded-lg">
                    <img
                      src={img}
                      alt={`${property.title} ${index + 2}`}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Description et caractéristiques */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Description
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-8">
                {property.description}
              </p>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Caractéristiques
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <Check size={18} className="text-green-500" />
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section des commentaires */}
            <CommentsSection 
              comments={comments.filter(c => c.propertyId === id)} 
              propertyId={id}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Carte d'information */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="text-3xl font-bold text-primary mb-4">
                {property.price}
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Type</span>
                  <span className="font-medium">{property.type}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Surface</span>
                  <span className="font-medium">{property.area}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Chambres</span>
                  <span className="font-medium flex items-center gap-1">
                    <Bed size={18} />
                    {property.bedrooms}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Salles de bain</span>
                  <span className="font-medium flex items-center gap-1">
                    <Bath size={18} />
                    {property.bathrooms}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-600 dark:text-gray-400">Note</span>
                  <span className="font-medium flex items-center gap-1">
                    <Star size={18} className="text-yellow-500 fill-current" />
                    {property.rating}/5 ({property.reviews} avis)
                  </span>
                </div>
              </div>
              
              <button className="w-full mt-6 px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors">
                Demander une visite
              </button>
            </div>

            {/* Agent immobilier */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Agent immobilier
              </h3>
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={property.agent.avatar}
                  alt={property.agent.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    {property.agent.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Agent certifié
                  </p>
                </div>
              </div>
              
              <div className="space-y-3">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  <Phone size={20} className="text-primary" />
                  <span className="font-medium">{property.agent.phone}</span>
                </a>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  <Mail size={20} className="text-primary" />
                  <span className="font-medium">{property.agent.email}</span>
                </a>
              </div>
            </div>

            {/* Formulaire de commentaire */}
            <CommentForm 
              propertyId={id} 
              onCommentSubmit={handleCommentSubmit}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;