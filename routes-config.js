/**
 * Configuration des routes de l'application
 * Ce fichier centralise tous les chemins d'URL utilisés dans l'application
 */

// Configuration de base de l'API
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'https://api.reineshop.com/v1',
  TIMEOUT: 30000, // 30 secondes
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 seconde
};

// Points de terminaison de l'API
export const API_ENDPOINTS = {
  // Authentification
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh-token',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
    RESEND_VERIFICATION_EMAIL: '/auth/resend-verification-email',
    ME: '/auth/me',
  },
  
  // Utilisateurs
  USERS: {
    BASE: '/users',
    BY_ID: (id) => `/users/${id}`,
    PROFILE: (userId) => `/users/${userId}/profile`,
    ADDRESSES: (userId) => `/users/${userId}/addresses`,
    ADDRESS_BY_ID: (userId, addressId) => `/users/${userId}/addresses/${addressId}`,
    ORDERS: (userId) => `/users/${userId}/orders`,
    ORDER_BY_ID: (userId, orderId) => `/users/${userId}/orders/${orderId}`,
    WISHLIST: (userId) => `/users/${userId}/wishlist`,
    WISHLIST_ITEM: (userId, productId) => `/users/${userId}/wishlist/${productId}`,
    PAYMENT_METHODS: (userId) => `/users/${userId}/payment-methods`,
    PAYMENT_METHOD_BY_ID: (userId, paymentMethodId) => `/users/${userId}/payment-methods/${paymentMethodId}`,
  },
  
  // Produits
  PRODUCTS: {
    BASE: '/products',
    BY_ID: (id) => `/products/${id}`,
    SEARCH: '/products/search',
    CATEGORIES: '/products/categories',
    CATEGORY_BY_ID: (categoryId) => `/products/categories/${categoryId}`,
    BY_CATEGORY: (categoryId) => `/products/categories/${categoryId}/products`,
    REVIEWS: (productId) => `/products/${productId}/reviews`,
    REVIEW_BY_ID: (productId, reviewId) => `/products/${productId}/reviews/${reviewId}`,
    RELATED: (productId) => `/products/${productId}/related`,
    POPULAR: '/products/popular',
    RECENT: '/products/recent',
    DISCOUNTED: '/products/discounted',
    FEATURED: '/products/featured',
  },
  
  // Commandes
  ORDERS: {
    BASE: '/orders',
    BY_ID: (id) => `/orders/${id}`,
    TRACK: (orderId) => `/orders/${orderId}/track`,
    CANCEL: (orderId) => `/orders/${orderId}/cancel`,
    RETURN: (orderId) => `/orders/${orderId}/return`,
    INVOICE: (orderId) => `/orders/${orderId}/invoice`,
  },
  
  // Panier
  CART: {
    BASE: '/cart',
    ITEMS: '/cart/items',
    ITEM_BY_ID: (itemId) => `/cart/items/${itemId}`,
    APPLY_COUPON: '/cart/apply-coupon',
    REMOVE_COUPON: '/cart/remove-coupon',
    CALCULATE_SHIPPING: '/cart/calculate-shipping',
  },
  
  // Paiements
  PAYMENTS: {
    BASE: '/payments',
    INTENT: '/payments/create-payment-intent',
    CONFIRM: (paymentId) => `/payments/${paymentId}/confirm`,
    WEBHOOK: '/payments/webhook',
    METHODS: '/payments/methods',
  },
  
  // Adresses
  ADDRESSES: {
    BASE: '/addresses',
    BY_ID: (id) => `/addresses/${id}`,
    VALIDATE: '/addresses/validate',
  },
  
  // Coupons
  COUPONS: {
    BASE: '/coupons',
    BY_CODE: (code) => `/coupons/${code}`,
    VALIDATE: '/coupons/validate',
  },
  
  // Téléchargements
  DOWNLOADS: {
    BASE: '/downloads',
    BY_ID: (id) => `/downloads/${id}`,
  },
  
  // Téléversements
  UPLOADS: {
    BASE: '/uploads',
    AVATAR: '/uploads/avatar',
    PRODUCT_IMAGE: '/uploads/products',
  },
};

// Chemins des pages de l'application
export const ROUTES = {
  // Pages publiques
  PUBLIC: {
    HOME: '/',
    SHOP: '/boutique',
    PRODUCT_DETAIL: (slug) => `/produit/${slug}`,
    CATEGORY: (slug) => `/categorie/${slug}`,
    CART: '/panier',
    CHECKOUT: '/paiement',
    CHECKOUT_SUCCESS: '/commande-confirmee',
    CHECKOUT_CANCEL: '/paiement-annule',
    LOGIN: '/connexion',
    REGISTER: '/inscription',
    FORGOT_PASSWORD: '/mot-de-passe-oublie',
    RESET_PASSWORD: '/reinitialiser-mot-de-passe',
    VERIFY_EMAIL: '/verifier-email',
    ABOUT: '/a-propos',
    CONTACT: '/contact',
    FAQ: '/faq',
    BLOG: '/blog',
    BLOG_POST: (slug) => `/blog/${slug}`,
    SEARCH: '/recherche',
    SITEMAP: '/plan-du-site',
    PRIVACY_POLICY: '/confidentialite',
    TERMS_AND_CONDITIONS: '/conditions-generales',
    SHIPPING_POLICY: '/livraison',
    RETURN_POLICY: '/retours-remboursements',
    NOT_FOUND: '/404',
    MAINTENANCE: '/maintenance',
    COMING_SOON: '/bientot-disponible',
  },
  
  // Tableau de bord utilisateur
  DASHBOARD: {
    BASE: '/mon-compte',
    PROFILE: '/mon-compte/profil',
    ADDRESSES: '/mon-compte/adresses',
    ORDERS: '/mon-compte/commandes',
    ORDER_DETAIL: (orderId) => `/mon-compte/commandes/${orderId}`,
    WISHLIST: '/mon-compte/liste-de-souhaits',
    PAYMENT_METHODS: '/mon-compte/moyens-de-paiement',
    DOWNLOADS: '/mon-compte/telechargements',
    REVIEWS: '/mon-compte/avis',
    SETTINGS: '/mon-compte/parametres',
    NOTIFICATIONS: '/mon-compte/notifications',
  },
  
  // Tableau de bord administrateur
  ADMIN: {
    BASE: '/admin',
    DASHBOARD: '/admin/dashboard',
    PRODUCTS: '/admin/produits',
    PRODUCT_DETAIL: (id) => `/admin/produits/${id}`,
    PRODUCT_CREATE: '/admin/produits/nouveau',
    PRODUCT_EDIT: (id) => `/admin/produits/${id}/modifier`,
    CATEGORIES: '/admin/categories',
    ORDERS: '/admin/commandes',
    ORDER_DETAIL: (id) => `/admin/commandes/${id}`,
    CUSTOMERS: '/admin/clients',
    CUSTOMER_DETAIL: (id) => `/admin/clients/${id}`,
    COUPONS: '/admin/codes-promo',
    REPORTS: '/admin/rapports',
    SETTINGS: '/admin/parametres',
    USERS: '/admin/utilisateurs',
    USER_DETAIL: (id) => `/admin/utilisateurs/${id}`,
    MEDIA: '/admin/media',
  },
};

// Configuration des en-têtes HTTP
export const HEADERS = {
  JSON: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  FORM_DATA: {
    'Content-Type': 'multipart/form-data',
  },
  AUTH: (token) => ({
    'Authorization': `Bearer ${token}`,
  }),
};

// Codes d'état HTTP courants
export const HTTP_STATUS = {
  // Réussites
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,
  
  // Redirections
  MOVED_PERMANENTLY: 301,
  FOUND: 302,
  NOT_MODIFIED: 304,
  
  // Erreurs client
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  NOT_ACCEPTABLE: 406,
  CONFLICT: 409,
  GONE: 410,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  
  // Erreurs serveur
  INTERNAL_SERVER_ERROR: 500,
  NOT_IMPLEMENTED: 501,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
};

// Configuration des messages d'erreur
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Erreur de connexion. Veuillez vérifier votre connexion Internet.',
  TIMEOUT_ERROR: 'La requête a expiré. Veuillez réessayer.',
  SERVER_ERROR: 'Une erreur est survenue sur le serveur. Veuillez réessayer plus tard.',
  UNAUTHORIZED: 'Vous devez être connecté pour accéder à cette ressource.',
  FORBIDDEN: 'Vous n\'êtes pas autorisé à accéder à cette ressource.',
  NOT_FOUND: 'La ressource demandée est introuvable.',
  VALIDATION_ERROR: 'Veuillez vérifier les champs du formulaire.',
  UNKNOWN_ERROR: 'Une erreur inconnue est survenue.',
};

// Configuration des paramètres de pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PER_PAGE: 12,
  PER_PAGE_OPTIONS: [12, 24, 48, 96],
  MAX_PER_PAGE: 100,
};

// Configuration des paramètres de tri
export const SORT_OPTIONS = {
  PRODUCTS: [
    { value: 'latest', label: 'Nouveautés' },
    { value: 'price-asc', label: 'Prix croissant' },
    { value: 'price-desc', label: 'Prix décroissant' },
    { value: 'name-asc', label: 'Nom (A-Z)' },
    { value: 'name-desc', label: 'Nom (Z-A)' },
    { value: 'popularity', label: 'Popularité' },
    { value: 'rating', label: 'Mieux notés' },
  ],
  REVIEWS: [
    { value: 'latest', label: 'Plus récentes' },
    { value: 'highest', label: 'Meilleures notes' },
    { value: 'lowest', label: 'Moins bonnes notes' },
    { value: 'most_helpful', label: 'Les plus utiles' },
  ],
};

// Configuration des paramètres de filtre
export const FILTER_OPTIONS = {
  PRICE_RANGES: [
    { id: '0-32750', label: 'Moins de 32 750 FCFA', min: 0, max: 50 },
    { id: '32750-65500', label: '32 750 FCFA - 65 500 FCFA', min: 50, max: 100 },
    { id: '65500-131000', label: '65 500 FCFA - 131 000 FCFA', min: 100, max: 200 },
    { id: '131000-327500', label: '131 000 FCFA - 327 500 FCFA', min: 200, max: 500 },
    { id: '327500-655000', label: '327 500 FCFA - 655 000 FCFA', min: 500, max: 1000 },
    { id: '655000-', label: 'Plus de 655 000 FCFA', min: 1000, max: null },
  ],
  RATINGS: [
    { id: '5', label: '5 étoiles', value: 5 },
    { id: '4', label: '4 étoiles et plus', value: 4 },
    { id: '3', label: '3 étoiles et plus', value: 3 },
    { id: '2', label: '2 étoiles et plus', value: 2 },
    { id: '1', label: '1 étoile et plus', value: 1 },
  ],
  AVAILABILITY: [
    { id: 'in_stock', label: 'En stock', value: true },
    { id: 'out_of_stock', label: 'En rupture', value: false },
  ],
};

// Configuration des paramètres de localisation
export const LOCALE = {
  DEFAULT: 'fr-FR',
  SUPPORTED: [
    { code: 'fr-FR', name: 'Français', flag: '🇫🇷' },
    { code: 'en-US', name: 'English', flag: '🇬🇧' },
    { code: 'es-ES', name: 'Español', flag: '🇪🇸' },
    { code: 'de-DE', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it-IT', name: 'Italiano', flag: '🇮🇹' },
  ],
  CURRENCY: 'FCFA',
  CURRENCY_SYMBOL: 'FCFA',
  DATE_FORMAT: 'DD/MM/YYYY',
  DATETIME_FORMAT: 'DD/MM/YYYY HH:mm',
  TIME_FORMAT: 'HH:mm',
};

// Configuration des paramètres SEO par page
export const SEO_CONFIG = {
  DEFAULT: {
    title: 'ReineShop - Votre boutique en ligne préférée',
    description: 'Découvrez notre sélection de produits de qualité',
    keywords: 'boutique en ligne, e-commerce, achats en ligne, produits de qualité, livraison rapide',
    image: '/images/og-image.jpg',
    type: 'website',
  },
  HOME: {
    title: 'Accueil | ReineShop',
    description: 'Bienvenue sur ReineShop, votre destination shopping en ligne pour des produits de qualité aux meilleurs prix.',
  },
  SHOP: {
    title: 'Boutique | ReineShop',
    description: 'Découvrez notre large gamme de produits disponibles à la vente.',
  },
  PRODUCT_DETAIL: (productName, description) => ({
    title: `${productName} | ReineShop`,
    description: description || `Découvrez ${productName} sur ReineShop. Livraison rapide et paiement sécurisé.`,
    type: 'product',
  }),
  CART: {
    title: 'Panier | ReineShop',
    description: 'Votre panier d\'achat sur ReineShop.',
  },
  CHECKOUT: {
    title: 'Paiement | ReineShop',
    description: 'Finalisez votre commande en toute sécurité avec notre processus de paiement simplifié.',
  },
  LOGIN: {
    title: 'Connexion | ReineShop',
    description: 'Connectez-vous à votre compte pour accéder à votre espace personnel et suivre vos commandes.',
  },
  REGISTER: {
    title: 'Inscription | ReineShop',
    description: 'Créez un compte pour profiter d\'une expérience personnalisée et suivre vos commandes facilement.',
  },
  ABOUT: {
    title: 'À propos | ReineShop',
    description: 'Découvrez notre histoire, notre équipe et nos valeurs qui font de nous votre boutique en ligne préférée.',
  },
  CONTACT: {
    title: 'Contact | ReineShop',
    description: 'Besoin d\'aide ? Contactez notre équipe qui se fera un plaisir de vous répondre dans les plus brefs délais.',
  },
  BLOG: {
    title: 'Blog | ReineShop',
    description: 'Découvrez nos articles de blog pour des conseils, astuces et actualités sur nos produits et services.',
  },
  NOT_FOUND: {
    title: 'Page introuvable | ReineShop',
    description: 'La page que vous recherchez semble introuvable. Revenez à l\'accueil pour continuer vos achats.',
  },
};

export default {
  API_CONFIG,
  API_ENDPOINTS,
  ROUTES,
  HEADERS,
  HTTP_STATUS,
  ERROR_MESSAGES,
  PAGINATION,
  SORT_OPTIONS,
  FILTER_OPTIONS,
  LOCALE,
  SEO_CONFIG,
};
