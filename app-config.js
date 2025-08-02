/**
 * Configuration de l'application
 * Ce fichier centralise tous les paramètres, constantes et configurations globales de l'application
 */

// Configuration de l'environnement
const ENV = {
  // Détermine si l'application est en mode développement
  IS_DEVELOPMENT: process.env.NODE_ENV === 'development',
  
  // Détermine si l'application est en mode production
  IS_PRODUCTION: process.env.NODE_ENV === 'production',
  
  // Détermine si l'application est en mode test
  IS_TEST: process.env.NODE_ENV === 'test',
  
  // URL de base de l'API (peut être surchargée par les variables d'environnement)
  API_URL: process.env.REACT_APP_API_URL || 'https://api.maboutique.com/v1',
  
  // Clé Google Analytics (si utilisée)
  GA_TRACKING_ID: process.env.REACT_APP_GA_TRACKING_ID || '',
  
  // Clé Stripe pour les paiements (à sécuriser en production)
  STRIPE_PUBLIC_KEY: process.env.REACT_APP_STRIPE_PUBLIC_KEY || 'pk_test_...',
  
  // Configuration de l'URL du site
  SITE_URL: process.env.REACT_APP_SITE_URL || 'https://www.maboutique.com',
  
  // Configuration du nom de l'application
  APP_NAME: 'Ma Boutique',
  
  // Version de l'application
  APP_VERSION: '1.0.0',
  
  // Auteur/Éditeur
  APP_AUTHOR: 'Équipe Ma Boutique',
  
  // Année de création
  APP_YEAR: new Date().getFullYear(),
};

// Configuration des paramètres de l'application
const APP_SETTINGS = {
  // Paramètres généraux
  GENERAL: {
    // Langue par défaut
    DEFAULT_LANGUAGE: 'fr-FR',
    
    // Devise par défaut
    DEFAULT_CURRENCY: 'EUR',
    
    // Fuseau horaire par défaut
    DEFAULT_TIMEZONE: 'Europe/Paris',
    
    // Format de date par défaut
    DATE_FORMAT: 'DD/MM/YYYY',
    
    // Format d'heure par défaut
    TIME_FORMAT: 'HH:mm',
    
    // Format de date et heure par défaut
    DATETIME_FORMAT: 'DD/MM/YYYY HH:mm',
  },
  
  // Paramètres de l'interface utilisateur
  UI: {
    // Thème par défaut (light/dark)
    THEME: 'light',
    
    // Mode de grille ou liste pour les produits
    DEFAULT_VIEW_MODE: 'grid', // 'grid' ou 'list'
    
    // Nombre de produits par page
    PRODUCTS_PER_PAGE: 12,
    
    // Activer/désactiver les animations
    ANIMATIONS_ENABLED: true,
    
    // Délai des notifications (en ms)
    NOTIFICATION_DURATION: 5000,
    
    // Délai avant affichage du loader (en ms)
    LOADING_DELAY: 300,
  },
  
  // Paramètres de l'API
  API: {
    // Délai d'attente des requêtes (en ms)
    TIMEOUT: 30000,
    
    // Nombre de tentatives en cas d'échec
    MAX_RETRIES: 3,
    
    // Délai entre les tentatives (en ms)
    RETRY_DELAY: 1000,
    
    // Taille maximale des fichiers uploadés (en octets)
    MAX_UPLOAD_SIZE: 5 * 1024 * 1024, // 5 Mo
    
    // Types de fichiers autorisés pour le téléversement
    ALLOWED_FILE_TYPES: [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
  },
  
  // Paramètres de cache
  CACHE: {
    // Durée de mise en cache par défaut (en secondes)
    DEFAULT_TTL: 3600, // 1 heure
    
    // Durée de mise en cache courte (pour les données fréquemment mises à jour)
    SHORT_TTL: 300, // 5 minutes
    
    // Durée de mise en cache longue (pour les données rarement mises à jour)
    LONG_TTL: 86400, // 24 heures
    
    // Taille maximale du cache (en octets)
    MAX_SIZE: 50 * 1024 * 1024, // 50 Mo
  },
  
  // Paramètres de sécurité
  SECURITY: {
    // Durée de validité du token d'authentification (en secondes)
    TOKEN_EXPIRES_IN: 3600, // 1 heure
    
    // Durée de validité du token de rafraîchissement (en secondes)
    REFRESH_TOKEN_EXPIRES_IN: 2592000, // 30 jours
    
    // Longueur minimale du mot de passe
    MIN_PASSWORD_LENGTH: 8,
    
    // Exigences de complexité du mot de passe
    PASSWORD_REQUIREMENTS: {
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: true,
    },
    
    // Configuration CORS
    CORS: {
      allowedOrigins: ['https://www.maboutique.com', 'https://api.maboutique.com'],
      allowedMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
      exposedHeaders: ['Content-Length', 'X-Total-Count'],
      allowCredentials: true,
      maxAge: 600, // 10 minutes
    },
  },
  
  // Paramètres des e-mails
  EMAIL: {
    // Expéditeur par défaut
    FROM: 'contact@maboutique.com',
    
    // Nom de l'expéditeur
    FROM_NAME: 'Ma Boutique',
    
    // Adresse de réponse
    REPLY_TO: 'ne-pas-repondre@maboutique.com',
    
    // Modèles d'e-mails
    TEMPLATES: {
      WELCOME: 'welcome',
      PASSWORD_RESET: 'password-reset',
      ORDER_CONFIRMATION: 'order-confirmation',
      ORDER_SHIPPED: 'order-shipped',
      ORDER_DELIVERED: 'order-delivered',
      NEWSLETTER_SUBSCRIPTION: 'newsletter-subscription',
      ACCOUNT_VERIFICATION: 'account-verification',
    },
  },
  
  // Paramètres des notifications
  NOTIFICATIONS: {
    // Activer/désactiver les notifications push
    PUSH_ENABLED: true,
    
    // Activer/désactiver les notifications par e-mail
    EMAIL_ENABLED: true,
    
    // Activer/désactiver les notifications in-app
    IN_APP_ENABLED: true,
    
    // Types de notifications
    TYPES: {
      ORDER_STATUS_UPDATED: 'order_status_updated',
      PAYMENT_RECEIVED: 'payment_received',
      SHIPMENT_SENT: 'shipment_sent',
      SHIPMENT_DELIVERED: 'shipment_delivered',
      ACCOUNT_VERIFIED: 'account_verified',
      PASSWORD_CHANGED: 'password_changed',
      NEWSLETTER_SUBSCRIBED: 'newsletter_subscribed',
      PRICE_DROP: 'price_drop',
      BACK_IN_STOCK: 'back_in_stock',
      NEW_REVIEW: 'new_review',
    },
  },
  
  // Paramètres du panier
  CART: {
    // Durée d'expiration du panier (en jours)
    EXPIRATION_DAYS: 30,
    
    // Nombre maximum d'articles dans le panier
    MAX_ITEMS: 100,
    
    // Quantité maximale par article
    MAX_QUANTITY_PER_ITEM: 10,
    
    // Activer/désactiver la persistance du panier
    PERSIST_CART: true,
  },
  
  // Paramètres des produits
  PRODUCTS: {
    // Taux de TVA par défaut (en %)
    DEFAULT_VAT_RATE: 20,
    
    // Seuil pour les produits en stock faible
    LOW_STOCK_THRESHOLD: 5,
    
    // Durée de mise en cache des images (en secondes)
    IMAGE_CACHE_DURATION: 2592000, // 30 jours
    
    // Tailles d'images disponibles
    IMAGE_SIZES: {
      THUMBNAIL: { width: 100, height: 100 },
      SMALL: { width: 300, height: 300 },
      MEDIUM: { width: 600, height: 600 },
      LARGE: { width: 800, height: 800 },
    },
  },
  
  // Paramètres de recherche
  SEARCH: {
    // Nombre de résultats par défaut
    RESULTS_PER_PAGE: 12,
    
    // Délai avant lancement de la recherche (en ms)
    DEBOUNCE_DELAY: 300,
    
    // Nombre minimum de caractères pour lancer une recherche
    MIN_CHARACTERS: 2,
    
    // Nombre maximum de suggestions
    MAX_SUGGESTIONS: 5,
    
    // Champs de recherche par défaut
    DEFAULT_FIELDS: ['name', 'description', 'sku', 'brand', 'categories'],
  },
  
  // Paramètres des avis
  REVIEWS: {
    // Activer/désactiver les avis
    ENABLED: true,
    
    // Exiger une connexion pour poster un avis
    LOGIN_REQUIRED: true,
    
    // Exiger un achat pour poster un avis
    PURCHASE_REQUIRED: true,
    
    // Modération des avis
    MODERATION_ENABLED: true,
    
    // Nombre minimum de caractères pour un avis
    MIN_LENGTH: 20,
    
    // Nombre maximum de caractères pour un avis
    MAX_LENGTH: 1000,
  },
  
  // Paramètres des commandes
  ORDERS: {
    // Numéro de commande préfixe
    PREFIX: 'CMD',
    
    // Longueur du numéro de commande (sans le préfixe)
    NUMBER_LENGTH: 8,
    
    // Statuts des commandes
    STATUS: {
      PENDING: 'en_attente',
      PROCESSING: 'en_cours',
      SHIPPED: 'expédiée',
      DELIVERED: 'livrée',
      CANCELLED: 'annulée',
      REFUNDED: 'remboursée',
      FAILED: 'échouée',
    },
    
    // Méthodes de paiement acceptées
    PAYMENT_METHODS: [
      { id: 'credit_card', name: 'Carte de crédit', icon: 'credit_card' },
      { id: 'paypal', name: 'PayPal', icon: 'paypal' },
      { id: 'bank_transfer', name: 'Virement bancaire', icon: 'account_balance' },
      { id: 'cash_on_delivery', name: 'Paiement à la livraison', icon: 'local_shipping' },
    ],
    
    // Méthodes de livraison disponibles
    SHIPPING_METHODS: [
      { 
        id: 'standard', 
        name: 'Livraison standard', 
        description: 'Livraison sous 3-5 jours ouvrés',
        price: 4.99,
        freeThreshold: 50,
        estimatedDays: { min: 3, max: 5 },
      },
      { 
        id: 'express', 
        name: 'Livraison express', 
        description: 'Livraison sous 24-48h',
        price: 9.99,
        freeThreshold: 100,
        estimatedDays: { min: 1, max: 2 },
      },
      { 
        id: 'pickup', 
        name: 'Retrait en magasin', 
        description: 'Retrait gratuit en magasin sous 24h',
        price: 0,
        estimatedDays: { min: 1, max: 1 },
      },
    ],
  },
  
  // Paramètres de l'administrateur
  ADMIN: {
    // Nombre d'éléments par page dans l'administration
    ITEMS_PER_PAGE: 20,
    
    // Rôles utilisateurs
    ROLES: {
      SUPER_ADMIN: 'super_admin',
      ADMIN: 'admin',
      EDITOR: 'editor',
      CUSTOMER: 'customer',
      GUEST: 'guest',
    },
    
    // Permissions
    PERMISSIONS: {
      // Gestion des produits
      MANAGE_PRODUCTS: 'manage_products',
      // Gestion des catégories
      MANAGE_CATEGORIES: 'manage_categories',
      // Gestion des commandes
      MANAGE_ORDERS: 'manage_orders',
      // Gestion des clients
      MANAGE_CUSTOMERS: 'manage_customers',
      // Gestion des avis
      MANAGE_REVIEWS: 'manage_reviews',
      // Gestion des coupons
      MANAGE_COUPONS: 'manage_coupons',
      // Gestion des médias
      MANAGE_MEDIA: 'manage_media',
      // Gestion des utilisateurs
      MANAGE_USERS: 'manage_users',
      // Gestion des rôles et permissions
      MANAGE_ROLES: 'manage_roles',
      // Accès aux rapports
      VIEW_REPORTS: 'view_reports',
      // Accès aux paramètres
      MANAGE_SETTINGS: 'manage_settings',
    },
  },
};

// Configuration des fonctionnalités (feature flags)
const FEATURES = {
  // Activer/désactiver la fonctionnalité de liste de souhaits
  WISHLIST: true,
  
  // Activer/désactiver la fonctionnalité de comparaison de produits
  PRODUCT_COMPARISON: true,
  
  // Activer/désactiver la fonctionnalité de notification de retour en stock
  BACK_IN_STOCK_NOTIFICATIONS: true,
  
  // Activer/désactiver la fonctionnalité de recommandations personnalisées
  PERSONALIZED_RECOMMENDATIONS: true,
  
  // Activer/désactiver la fonctionnalité de recherche avancée
  ADVANCED_SEARCH: true,
  
  // Activer/désactiver la fonctionnalité de filtrage avancé
  ADVANCED_FILTERS: true,
  
  // Activer/désactiver la fonctionnalité de mode hors ligne
  OFFLINE_MODE: true,
  
  // Activer/désactiver la fonctionnalité de PWA (Progressive Web App)
  PWA: true,
  
  // Activer/désactiver la fonctionnalité de notifications push
  PUSH_NOTIFICATIONS: true,
  
  // Activer/désactiver la fonctionnalité de chat en direct
  LIVE_CHAT: false,
  
  // Activer/désactiver la fonctionnalité de paiement en plusieurs fois
  INSTALLMENT_PAYMENTS: true,
  
  // Activer/désactiver la fonctionnalité de cadeaux
  GIFT_CARDS: true,
  
  // Activer/désactiver la fonctionnalité de parrainage
  REFERRAL_PROGRAM: true,
  
  // Activer/désactiver la fonctionnalité de fidélité
  LOYALTY_PROGRAM: true,
  
  // Activer/désactiver la fonctionnalité de retour de produits
  PRODUCT_RETURNS: true,
  
  // Activer/désactiver la fonctionnalité de suivi de commande en temps réel
  REAL_TIME_ORDER_TRACKING: true,
};

// Configuration des intégrations tierces
const INTEGRATIONS = {
  // Configuration Google Analytics
  GOOGLE_ANALYTICS: {
    ENABLED: true,
    TRACKING_ID: ENV.GA_TRACKING_ID,
    ANONYMIZE_IP: true,
    DEBUG_MODE: ENV.IS_DEVELOPMENT,
  },
  
  // Configuration Facebook Pixel
  FACEBOOK_PIXEL: {
    ENABLED: true,
    PIXEL_ID: '',
  },
  
  // Configuration Google Tag Manager
  GOOGLE_TAG_MANAGER: {
    ENABLED: true,
    CONTAINER_ID: '',
  },
  
  // Configuration Stripe
  STRIPE: {
    ENABLED: true,
    PUBLIC_KEY: ENV.STRIPE_PUBLIC_KEY,
    CURRENCY: 'eur',
    LOCALE: 'fr',
  },
  
  // Configuration PayPal
  PAYPAL: {
    ENABLED: true,
    CLIENT_ID: '',
    CURRENCY: 'EUR',
    ENVIRONMENT: ENV.IS_PRODUCTION ? 'production' : 'sandbox',
  },
  
  // Configuration des réseaux sociaux
  SOCIAL_MEDIA: {
    FACEBOOK: 'https://facebook.com/maboutique',
    TWITTER: 'https://twitter.com/maboutique',
    INSTAGRAM: 'https://instagram.com/maboutique',
    PINTEREST: 'https://pinterest.com/maboutique',
    YOUTUBE: 'https://youtube.com/maboutique',
    LINKEDIN: 'https://linkedin.com/company/maboutique',
  },
};

// Configuration des messages et textes de l'application
const MESSAGES = {
  // Messages d'erreur génériques
  ERRORS: {
    REQUIRED_FIELD: 'Ce champ est obligatoire',
    INVALID_EMAIL: 'Veuillez saisir une adresse e-mail valide',
    INVALID_PHONE: 'Veuillez saisir un numéro de téléphone valide',
    INVALID_ZIP_CODE: 'Veuillez saisir un code postal valide',
    INVALID_DATE: 'Veuillez saisir une date valide',
    MIN_LENGTH: (length) => `Doit contenir au moins ${length} caractères`,
    MAX_LENGTH: (length) => `Ne doit pas dépasser ${length} caractères`,
    PASSWORD_MISMATCH: 'Les mots de passe ne correspondent pas',
    INVALID_CREDENTIALS: 'Identifiants incorrects',
    NETWORK_ERROR: 'Erreur de connexion. Veuillez vérifier votre connexion Internet.',
    SERVER_ERROR: 'Une erreur est survenue sur le serveur. Veuillez réessayer plus tard.',
    UNAUTHORIZED: 'Accès non autorisé. Veuillez vous connecter.',
    FORBIDDEN: 'Vous n\'êtes pas autorisé à effectuer cette action.',
    NOT_FOUND: 'La ressource demandée est introuvable.',
    VALIDATION_ERROR: 'Veuillez vérifier les champs du formulaire.',
    UNKNOWN_ERROR: 'Une erreur inconnue est survenue.',
  },
  
  // Messages de succès
  SUCCESS: {
    PROFILE_UPDATED: 'Votre profil a été mis à jour avec succès',
    PASSWORD_UPDATED: 'Votre mot de passe a été mis à jour avec succès',
    EMAIL_VERIFICATION_SENT: 'Un e-mail de vérification a été envoyé à votre adresse',
    PASSWORD_RESET_SENT: 'Un e-mail de réinitialisation de mot de passe a été envoyé',
    PASSWORD_RESET_SUCCESS: 'Votre mot de passe a été réinitialisé avec succès',
    ORDER_PLACED: 'Votre commande a été passée avec succès',
    REVIEW_SUBMITTED: 'Votre avis a été soumis avec succès',
    ITEM_ADDED_TO_CART: 'Article ajouté au panier',
    ITEM_ADDED_TO_WISHLIST: 'Article ajouté à votre liste de souhaits',
    ITEM_REMOVED_FROM_WISHLIST: 'Article retiré de votre liste de souhaits',
    COUPON_APPLIED: 'Code promo appliqué avec succès',
    COUPON_REMOVED: 'Code promo retiré',
    NEWSLETTER_SUBSCRIBED: 'Merci pour votre inscription à notre newsletter',
    CONTACT_FORM_SENT: 'Votre message a été envoyé avec succès',
  },
  
  // Messages d'aide
  HELP: {
    PASSWORD_REQUIREMENTS: 'Le mot de passe doit contenir au moins 8 caractères, dont des majuscules, des minuscules, des chiffres et des caractères spéciaux',
    OPTIONAL_FIELD: 'Ce champ est optionnel',
    SEARCH_HELP: 'Appuyez sur Entrée pour lancer la recherche',
    NO_RESULTS: 'Aucun résultat trouvé',
    LOADING: 'Chargement en cours...',
    PROCESSING: 'Traitement en cours...',
  },
};

// Configuration des paramètres de débogage
const DEBUG = {
  // Activer/désactiver les logs de débogage
  ENABLED: ENV.IS_DEVELOPMENT,
  
  // Niveau de détail des logs (0: aucun, 1: erreurs, 2: avertissements, 3: infos, 4: débogage, 5: trace)
  LOG_LEVEL: ENV.IS_DEVELOPMENT ? 5 : 1,
  
  // Activer/désactiver la journalisation des actions Redux
  LOG_ACTIONS: true,
  
  // Activer/désactiver la journalisation des appels API
  LOG_API_CALLS: true,
  
  // Activer/désactiver la simulation d'erreurs
  SIMULATE_ERRORS: false,
  
  // Activer/désactiver le mode maintenance
  MAINTENANCE_MODE: false,
  
  // Activer/désactiver le mode bêta
  BETA_FEATURES: false,
};

// Export de la configuration complète
const CONFIG = {
  // Environnement
  ENV,
  
  // Paramètres de l'application
  SETTINGS: APP_SETTINGS,
  
  // Fonctionnalités
  FEATURES,
  
  // Intégrations tierces
  INTEGRATIONS,
  
  // Messages et textes
  MESSAGES,
  
  // Débogage
  DEBUG,
};

// Export par défaut
// En développement, on rend la configuration modifiable via la console
if (ENV.IS_DEVELOPMENT && typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
  console.log('Configuration de l\'application chargée:', CONFIG);
}

export default CONFIG;
