/**
 * Configuration des clés API externes
 * IMPORTANT: Ne jamais committer ce fichier avec des clés réelles dans un dépôt public
 * Utilisez des variables d'environnement ou un service de gestion des secrets en production
 */

// Clé API Stripe (paiement)
const STRIPE_PUBLIC_KEY = 'pk_test_votre_cle_stripe_publique';
const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY; // À définir côté serveur

// Clé API Google Maps (pour la localisation des magasins)
const GOOGLE_MAPS_API_KEY = 'votre_cle_google_maps';

// Clé API SendGrid (envoi d'emails)
const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY; // À définir côté serveur

// Configuration de l'API de conversion de devises
const CURRENCY_CONVERTER_API_KEY = 'votre_cle_convertisseur_devise';
const CURRENCY_CONVERTER_API_URL = 'https://api.exchangerate-api.com/v4/latest/EUR';

// Configuration de l'API d'analyse (Google Analytics, etc.)
const GOOGLE_ANALYTICS_ID = 'UA-XXXXXXXXX-X';
const FACEBOOK_PIXEL_ID = 'XXXXXXXXXXXXXXX';

// Configuration des URLs d'API
const API_BASE_URL = process.env.NODE_ENV === 'production'
  ? 'https://api.votresite.com/v1'
  : 'http://localhost:3000/api';

// Configuration des endpoints API
const API_ENDPOINTS = {
  PRODUCTS: `${API_BASE_URL}/products`,
  CATEGORIES: `${API_BASE_URL}/categories`,
  ORDERS: `${API_BASE_URL}/orders`,
  USERS: `${API_BASE_URL}/users`,
  AUTH: `${API_BASE_URL}/auth`,
  UPLOAD: `${API_BASE_URL}/upload`
};

// Exporte la configuration
export {
  STRIPE_PUBLIC_KEY,
  GOOGLE_MAPS_API_KEY,
  GOOGLE_ANALYTICS_ID,
  FACEBOOK_PIXEL_ID,
  CURRENCY_CONVERTER_API_KEY,
  CURRENCY_CONVERTER_API_URL,
  API_BASE_URL,
  API_ENDPOINTS
};

// Fonction utilitaire pour les en-têtes d'authentification
export const getAuthHeaders = (token) => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
});

// Fonction pour gérer les erreurs d'API
export const handleApiError = (error) => {
  console.error('Erreur API:', error);
  
  if (error.response) {
    // La requête a été faite et le serveur a répondu avec un code d'erreur
    console.error('Détails de l\'erreur:', {
      status: error.response.status,
      data: error.response.data,
      headers: error.response.headers
    });
    
    return {
      success: false,
      status: error.response.status,
      message: error.response.data?.message || 'Une erreur est survenue',
      data: error.response.data
    };
  } else if (error.request) {
    // La requête a été faite mais aucune réponse n'a été reçue
    console.error('Aucune réponse du serveur:', error.request);
    return {
      success: false,
      message: 'Aucune réponse du serveur. Vérifiez votre connexion internet.'
    };
  } else {
    // Une erreur s'est produite lors de la configuration de la requête
    console.error('Erreur de configuration de la requête:', error.message);
    return {
      success: false,
      message: 'Erreur de configuration de la requête: ' + error.message
    };
  }
};
