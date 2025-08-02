/**
 * Configuration des API
 * Ce fichier centralise tous les endpoints et configurations des API externes et internes
 */

// URL de base de l'API (peut être surchargée par les variables d'environnement)
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://api.maboutique.com/v1';

// Configuration des endpoints de l'API
const API_ENDPOINTS = {
  // Authentification
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    REFRESH_TOKEN: `${API_BASE_URL}/auth/refresh-token`,
    FORGOT_PASSWORD: `${API_BASE_URL}/auth/forgot-password`,
    RESET_PASSWORD: `${API_BASE_URL}/auth/reset-password`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    ME: `${API_BASE_URL}/auth/me`,
  },

  // Produits
  PRODUCTS: {
    BASE: `${API_BASE_URL}/products`,
    FEATURED: `${API_BASE_URL}/products/featured`,
    CATEGORY: (categoryId) => `${API_BASE_URL}/products/category/${categoryId}`,
    SEARCH: `${API_BASE_URL}/products/search`,
    REVIEWS: (productId) => `${API_BASE_URL}/products/${productId}/reviews`,
  },

  // Catégories
  CATEGORIES: {
    BASE: `${API_BASE_URL}/categories`,
    TREE: `${API_BASE_URL}/categories/tree`,
    PRODUCTS: (categoryId) => `${API_BASE_URL}/categories/${categoryId}/products`,
  },

  // Panier
  CART: {
    BASE: `${API_BASE_URL}/cart`,
    ITEM: (itemId) => `${API_BASE_URL}/cart/items/${itemId}`,
    APPLY_COUPON: `${API_BASE_URL}/cart/apply-coupon`,
  },

  // Commandes
  ORDERS: {
    BASE: `${API_BASE_URL}/orders`,
    SINGLE: (orderId) => `${API_BASE_URL}/orders/${orderId}`,
    TRACK: (orderId) => `${API_BASE_URL}/orders/${orderId}/track`,
    CANCEL: (orderId) => `${API_BASE_URL}/orders/${orderId}/cancel`,
  },

  // Paiements
  PAYMENTS: {
    CREATE_INTENT: `${API_BASE_URL}/payments/create-intent`,
    CONFIRM: (paymentId) => `${API_BASE_URL}/payments/${paymentId}/confirm`,
  },

  // Utilisateurs
  USERS: {
    BASE: `${API_BASE_URL}/users`,
    PROFILE: `${API_BASE_URL}/users/profile`,
    ADDRESSES: `${API_BASE_URL}/users/addresses`,
    ADDRESS: (addressId) => `${API_BASE_URL}/users/addresses/${addressId}`,
    PASSWORD: `${API_BASE_URL}/users/password`,
    AVATAR: `${API_BASE_URL}/users/avatar`,
  },

  // Souhaits
  WISHLIST: {
    BASE: `${API_BASE_URL}/wishlist`,
    ITEM: (productId) => `${API_BASE_URL}/wishlist/items/${productId}`,
  },

  // Avis clients
  REVIEWS: {
    BASE: `${API_BASE_URL}/reviews`,
    PRODUCT: (productId) => `${API_BASE_URL}/products/${productId}/reviews`,
    SINGLE: (reviewId) => `${API_BASE_URL}/reviews/${reviewId}`,
  },
};

// Configuration des en-têtes par défaut
const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  'X-Requested-With': 'XMLHttpRequest',
};

// Configuration des timeouts
const TIMEOUTS = {
  SHORT: 10000, // 10 secondes
  MEDIUM: 30000, // 30 secondes
  LONG: 60000, // 1 minute
};

// Configuration du cache
const CACHE_CONFIG = {
  ENABLED: true,
  DEFAULT_TTL: 300, // 5 minutes en secondes
  PREFIX: 'api_cache_',
};

// Configuration des tentatives de requête
const RETRY_CONFIG = {
  MAX_RETRIES: 3,
  INITIAL_DELAY: 1000, // 1 seconde
  MAX_DELAY: 5000, // 5 secondes
};

// Configuration des erreurs
const ERROR_CODES = {
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  VALIDATION_ERROR: 422,
  TOO_MANY_REQUESTS: 429,
  SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

// Configuration des services tiers
const THIRD_PARTY = {
  // Google Analytics
  GOOGLE_ANALYTICS: {
    TRACKING_ID: process.env.REACT_APP_GA_TRACKING_ID || '',
  },
  
  // Stripe (paiements)
  STRIPE: {
    PUBLIC_KEY: process.env.REACT_APP_STRIPE_PUBLIC_KEY || 'pk_test_...',
    API_VERSION: '2023-10-16',
  },
  
  // Google Maps (pour les adresses)
  GOOGLE_MAPS: {
    API_KEY: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || '',
    DEFAULT_ZOOM: 12,
  },
  
  // ReCAPTCHA
  RECAPTCHA: {
    SITE_KEY: process.env.REACT_APP_RECAPTCHA_SITE_KEY || '',
  },
};

// Configuration des webhooks
const WEBHOOKS = {
  STRIPE: `${API_BASE_URL}/webhooks/stripe`,
  PAYPAL: `${API_BASE_URL}/webhooks/paypal`,
  SHIPMENT: `${API_BASE_URL}/webhooks/shipment`,
};

// Configuration pour le mode hors ligne
const OFFLINE_CONFIG = {
  ENABLED: true,
  QUEUE_REQUESTS: true,
  SYNC_INTERVAL: 30000, // 30 secondes
  SYNC_ON_CONNECTION_RESTORED: true,
};

// Exporter la configuration
const apiConfig = {
  BASE_URL: API_BASE_URL,
  ENDPOINTS: API_ENDPOINTS,
  HEADERS: DEFAULT_HEADERS,
  TIMEOUTS,
  CACHE: CACHE_CONFIG,
  RETRY: RETRY_CONFIG,
  ERROR_CODES,
  THIRD_PARTY,
  WEBHOOKS,
  OFFLINE: OFFLINE_CONFIG,
};

export default apiConfig;