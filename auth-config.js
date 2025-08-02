/**
 * Configuration de l'authentification et de l'autorisation
 * Ce fichier gère la configuration de l'authentification, des rôles, des permissions et de la sécurité
 */

import CONFIG from './app-config';

// Configuration des rôles et permissions
export const ROLES = {
  // Administrateur système (accès complet)
  SUPER_ADMIN: {
    id: 'super_admin',
    name: 'Super Administrateur',
    level: 1000,
    description: 'Accès complet à toutes les fonctionnalités du système',
    permissions: Object.values(CONFIG.SETTINGS.ADMIN.PERMISSIONS),
  },
  
  // Administrateur (accès complet sauf gestion des super administrateurs)
  ADMIN: {
    id: 'admin',
    name: 'Administrateur',
    level: 900,
    description: 'Accès complet à la gestion du site, sauf la gestion des super administrateurs',
    permissions: [
      CONFIG.SETTINGS.ADMIN.PERMISSIONS.MANAGE_PRODUCTS,
      CONFIG.SETTINGS.ADMIN.PERMISSIONS.MANAGE_CATEGORIES,
      CONFIG.SETTINGS.ADMIN.PERMISSIONS.MANAGE_ORDERS,
      CONFIG.SETTINGS.ADMIN.PERMISSIONS.MANAGE_CUSTOMERS,
      CONFIG.SETTINGS.ADMIN.PERMISSIONS.MANAGE_REVIEWS,
      CONFIG.SETTINGS.ADMIN.PERMISSIONS.MANAGE_COUPONS,
      CONFIG.SETTINGS.ADMIN.PERMISSIONS.MANAGE_MEDIA,
      CONFIG.SETTINGS.ADMIN.PERMISSIONS.VIEW_REPORTS,
    ],
  },
  
  // Éditeur (gestion du contenu)
  EDITOR: {
    id: 'editor',
    name: 'Éditeur',
    level: 800,
    description: 'Peut gérer le contenu mais pas les paramètres système',
    permissions: [
      CONFIG.SETTINGS.ADMIN.PERMISSIONS.MANAGE_PRODUCTS,
      CONFIG.SETTINGS.ADMIN.PERMISSIONS.MANAGE_CATEGORIES,
      CONFIG.SETTINGS.ADMIN.PERMISSIONS.MANAGE_MEDIA,
    ],
  },
  
  // Client (utilisateur authentifié)
  CUSTOMER: {
    id: 'customer',
    name: 'Client',
    level: 100,
    description: 'Utilisateur authentifié avec un compte client',
    permissions: [
      'view_products',
      'place_orders',
      'write_reviews',
      'manage_wishlist',
      'manage_addresses',
      'view_order_history',
      'track_orders',
      'manage_payment_methods',
    ],
  },
  
  // Invité (utilisateur non authentifié)
  GUEST: {
    id: 'guest',
    name: 'Invité',
    level: 0,
    description: 'Utilisateur non authentifié',
    permissions: [
      'browse_products',
      'view_product_details',
      'add_to_cart',
      'initiate_checkout',
      'register',
      'request_password_reset',
    ],
  },
};

// Configuration des stratégies d'authentification
export const AUTH_STRATEGIES = {
  // Authentification par email/mot de passe
  LOCAL: 'local',
  
  // Authentification sociale
  GOOGLE: 'google',
  FACEBOOK: 'facebook',
  APPLE: 'apple',
  
  // Authentification sans mot de passe
  MAGIC_LINK: 'magic_link',
  
  // Authentification à deux facteurs
  TWO_FACTOR: 'two_factor',
};

// Configuration des fournisseurs OAuth
export const OAUTH_PROVIDERS = {
  GOOGLE: {
    name: 'google',
    clientId: process.env.REACT_APP_GOOGLE_CLIENT_ID || '',
    authorizationUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    scope: [
      'https://www.googleapis.com/auth/userinfo.profile',
      'https://www.googleapis.com/auth/userinfo.email',
    ].join(' '),
    responseType: 'code',
    accessType: 'offline',
    prompt: 'consent',
  },
  
  FACEBOOK: {
    name: 'facebook',
    clientId: process.env.REACT_APP_FACEBOOK_APP_ID || '',
    authorizationUrl: 'https://www.facebook.com/v12.0/dialog/oauth',
    scope: ['email', 'public_profile'].join(','),
    responseType: 'code',
  },
  
  APPLE: {
    name: 'apple',
    clientId: process.env.REACT_APP_APPLE_CLIENT_ID || '',
    authorizationUrl: 'https://appleid.apple.com/auth/authorize',
    scope: ['name', 'email'],
    responseType: 'code',
    responseMode: 'form_post',
  },
};

// Configuration des jetons d'authentification
export const TOKEN_CONFIG = {
  // Durée de validité du jeton d'accès (en secondes)
  ACCESS_TOKEN_EXPIRES_IN: CONFIG.SETTINGS.SECURITY.TOKEN_EXPIRES_IN,
  
  // Durée de validité du jeton de rafraîchissement (en secondes)
  REFRESH_TOKEN_EXPIRES_IN: CONFIG.SETTINGS.SECURITY.REFRESH_TOKEN_EXPIRES_IN,
  
  // Durée de validité du jeton de réinitialisation de mot de passe (en secondes)
  PASSWORD_RESET_TOKEN_EXPIRES_IN: 3600, // 1 heure
  
  // Durée de validité du jeton de vérification d'email (en secondes)
  EMAIL_VERIFICATION_TOKEN_EXPIRES_IN: 86400, // 24 heures
  
  // Longueur du jeton
  TOKEN_LENGTH: 64,
  
  // Caractères autorisés dans les jetons
  TOKEN_CHARS: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~',
};

// Configuration des cookies d'authentification
export const COOKIE_CONFIG = {
  // Nom du cookie d'authentification
  AUTH_TOKEN: 'auth_token',
  
  // Nom du cookie de rafraîchissement
  REFRESH_TOKEN: 'refresh_token',
  
  // Durée de validité du cookie (en jours)
  MAX_AGE: 30,
  
  // Domaine du cookie
  DOMAIN: process.env.REACT_APP_COOKIE_DOMAIN || window.location.hostname,
  
  // Chemin du cookie
  PATH: '/',
  
  // Sécuriser le cookie (HTTPS uniquement)
  SECURE: process.env.NODE_ENV === 'production',
  
  // Empêcher l'accès au cookie via JavaScript
  HTTP_ONLY: true,
  
  // Politique de même site
  SAME_SITE: 'lax', // 'strict', 'lax' ou 'none'
};

// Configuration des en-têtes d'authentification
export const AUTH_HEADERS = {
  // En-tête pour le jeton d'accès
  ACCESS_TOKEN: 'Authorization',
  
  // Préfixe du jeton d'accès (ex: 'Bearer ')
  TOKEN_PREFIX: 'Bearer ',
  
  // En-tête pour le jeton de rafraîchissement
  REFRESH_TOKEN: 'X-Refresh-Token',
  
  // En-tête pour l'ID de l'appareil
  DEVICE_ID: 'X-Device-Id',
  
  // En-tête pour la version de l'application
  APP_VERSION: 'X-App-Version',
  
  // En-tête pour la plateforme (web, ios, android)
  PLATFORM: 'X-Platform',
};

// Configuration des stratégies de sécurité
export const SECURITY_CONFIG = {
  // Exigences de complexité du mot de passe
  PASSWORD_REQUIREMENTS: CONFIG.SETTINGS.SECURITY.PASSWORD_REQUIREMENTS,
  
  // Tentatives de connexion maximales avant verrouillage du compte
  MAX_LOGIN_ATTEMPTS: 5,
  
  // Durée de verrouillage du compte après dépassement des tentatives (en minutes)
  ACCOUNT_LOCKOUT_DURATION: 15,
  
  // Exiger une vérification d'email
  REQUIRE_EMAIL_VERIFICATION: true,
  
  // Activer l'authentification à deux facteurs
  ENABLE_2FA: true,
  
  // Méthodes 2FA supportées
  TWO_FACTOR_METHODS: ['authenticator', 'sms', 'email'],
  
  // Durée de validité du code 2FA (en secondes)
  TWO_FACTOR_CODE_EXPIRES_IN: 300, // 5 minutes
  
  // Longueur du code 2FA
  TWO_FACTOR_CODE_LENGTH: 6,
  
  // Activer la vérification d'appareil
  ENABLE_DEVICE_VERIFICATION: true,
  
  // Durée de validité de la vérification d'appareil (en jours)
  DEVICE_VERIFICATION_EXPIRES_IN: 30,
  
  // Activer la détection d'activité suspecte
  ENABLE_SUSPICIOUS_ACTIVITY_DETECTION: true,
  
  // Seuil d'activité suspecte (nombre de tentatives)
  SUSPICIOUS_ACTIVITY_THRESHOLD: 3,
  
  // Activer la protection contre les attaques par force brute
  ENABLE_BRUTE_FORCE_PROTECTION: true,
  
  // Seuil de verrouillage pour la protection contre les attaques par force brute
  BRUTE_FORCE_THRESHOLD: 10,
  
  // Durée de blocage pour la protection contre les attaques par force brute (en minutes)
  BRUTE_FORCE_BLOCK_DURATION: 30,
};

// Configuration des messages d'erreur d'authentification
export const AUTH_ERRORS = {
  // Erreurs de validation
  VALIDATION: {
    EMAIL_REQUIRED: 'L\'adresse email est requise',
    EMAIL_INVALID: 'Veuillez saisir une adresse email valide',
    PASSWORD_REQUIRED: 'Le mot de passe est requis',
    PASSWORD_TOO_SHORT: `Le mot de passe doit contenir au moins ${SECURITY_CONFIG.PASSWORD_REQUIREMENTS.minLength} caractères`,
    PASSWORD_MISMATCH: 'Les mots de passe ne correspondent pas',
    CURRENT_PASSWORD_REQUIRED: 'Le mot de passe actuel est requis',
    NEW_PASSWORD_REQUIRED: 'Le nouveau mot de passe est requis',
    TOKEN_REQUIRED: 'Le jeton est requis',
    INVALID_TOKEN: 'Jeton invalide ou expiré',
    INVALID_CREDENTIALS: 'Identifiants invalides',
  },
  
  // Erreurs d'authentification
  AUTHENTICATION: {
    UNAUTHORIZED: 'Non autorisé. Veuillez vous connecter.',
    INVALID_CREDENTIALS: 'Email ou mot de passe incorrect',
    ACCOUNT_LOCKED: 'Votre compte est temporairement verrouillé. Veuillez réessayer plus tard.',
    TOO_MANY_ATTEMPTS: 'Trop de tentatives échouées. Veuillez réessayer plus tard.',
    ACCOUNT_DISABLED: 'Votre compte a été désactivé. Veuillez contacter le support.',
    EMAIL_NOT_VERIFIED: 'Veuvez vérifier votre adresse email pour continuer.',
    TWO_FACTOR_REQUIRED: 'Vérification à deux facteurs requise',
    TWO_FACTOR_INVALID: 'Code de vérification invalide ou expiré',
    SESSION_EXPIRED: 'Votre session a expiré. Veuillez vous reconnecter.',
    DEVICE_NOT_TRUSTED: 'Appareil non reconnu. Une vérification supplémentaire est nécessaire.',
  },
  
  // Erreurs d'autorisation
  AUTHORIZATION: {
    FORBIDDEN: 'Vous n\'êtes pas autorisé à accéder à cette ressource.',
    INSUFFICIENT_PERMISSIONS: 'Permissions insuffisantes pour effectuer cette action.',
    ROLE_REQUIRED: 'Rôle requis non attribué.',
    PERMISSION_REQUIRED: 'Permission requise manquante.',
  },
  
  // Erreurs de compte
  ACCOUNT: {
    EMAIL_ALREADY_EXISTS: 'Cette adresse email est déjà utilisée.',
    USER_NOT_FOUND: 'Aucun compte trouvé avec cette adresse email.',
    INVALID_PASSWORD_RESET_TOKEN: 'Lien de réinitialisation de mot de passe invalide ou expiré.',
    PASSWORD_RESET_EXPIRED: 'Le lien de réinitialisation de mot de passe a expiré.',
    EMAIL_VERIFICATION_EXPIRED: 'Le lien de vérification d\'email a expiré.',
    DEVICE_NOT_FOUND: 'Appareil non reconnu. Veuillez vous reconnecter.',
  },
  
  // Erreurs de validation des données
  VALIDATION_ERRORS: {
    INVALID_EMAIL: 'Adresse email invalide',
    WEAK_PASSWORD: 'Le mot de passe est trop faible',
    INVALID_PHONE: 'Numéro de téléphone invalide',
    INVALID_BIRTHDATE: 'Date de naissance invalide',
    INVALID_POSTAL_CODE: 'Code postal invalide',
    INVALID_COUNTRY: 'Pays invalide',
    INVALID_LANGUAGE: 'Langue invalide',
    INVALID_TIMEZONE: 'Fuseau horaire invalide',
    INVALID_CURRENCY: 'Devise invalide',
  },
};

// Configuration des messages de succès d'authentification
export const AUTH_SUCCESS = {
  // Messages de connexion
  LOGIN: 'Connexion réussie',
  LOGOUT: 'Déconnexion réussie',
  
  // Messages d'inscription
  REGISTRATION: 'Inscription réussie. Veuillez vérifier votre email.',
  EMAIL_VERIFICATION_SENT: 'Email de vérification envoyé avec succès.',
  EMAIL_VERIFIED: 'Email vérifié avec succès.',
  
  // Messages de mot de passe
  PASSWORD_UPDATED: 'Mot de passe mis à jour avec succès.',
  PASSWORD_RESET_EMAIL_SENT: 'Instructions de réinitialisation de mot de passe envoyées par email.',
  PASSWORD_RESET_SUCCESS: 'Réinitialisation du mot de passe réussie. Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.',
  
  // Messages de profil
  PROFILE_UPDATED: 'Profil mis à jour avec succès.',
  AVATAR_UPDATED: 'Photo de profil mise à jour avec succès.',
  
  // Messages 2FA
  TWO_FACTOR_ENABLED: 'Authentification à deux facteurs activée.',
  TWO_FACTOR_DISABLED: 'Authentification à deux facteurs désactivée.',
  TWO_FACTOR_CODE_SENT: 'Code de vérification envoyé avec succès.',
  TWO_FACTOR_VERIFIED: 'Vérification à deux facteurs réussie.',
  
  // Messages d'appareil
  DEVICE_VERIFIED: 'Appareil vérifié avec succès.',
  DEVICE_REVOKED: 'Appareil révoqué avec succès.',
  
  // Messages de session
  SESSION_REVOKED: 'Session révoquée avec succès.',
  SESSIONS_REVOKED: 'Toutes les sessions ont été révoquées avec succès.',
};

// Configuration des modèles d'emails
export const EMAIL_TEMPLATES = {
  // Vérification d'email
  EMAIL_VERIFICATION: {
    SUBJECT: 'Veuvez vérifier votre adresse email',
    TEMPLATE: 'email-verification',
    EXPIRES_IN: '24 heures',
  },
  
  // Réinitialisation de mot de passe
  PASSWORD_RESET: {
    SUBJECT: 'Réinitialisation de votre mot de passe',
    TEMPLATE: 'password-reset',
    EXPIRES_IN: '1 heure',
  },
  
  // Confirmation de changement d'email
  EMAIL_CHANGE: {
    SUBJECT: 'Confirmation de changement d\'adresse email',
    TEMPLATE: 'email-change',
    EXPIRES_IN: '24 heures',
  },
  
  // Notification de connexion suspecte
  SUSPICIOUS_LOGIN: {
    SUBJECT: 'Connexion suspecte détectée',
    TEMPLATE: 'suspicious-login',
  },
  
  // Notification de nouveau périphérique
  NEW_DEVICE: {
    SUBJECT: 'Nouvelle connexion détectée',
    TEMPLATE: 'new-device',
  },
  
  // Notification de changement de mot de passe
  PASSWORD_CHANGED: {
    SUBJECT: 'Votre mot de passe a été modifié',
    TEMPLATE: 'password-changed',
  },
  
  // Notification de désactivation de compte
  ACCOUNT_DISABLED: {
    SUBJECT: 'Votre compte a été désactivé',
    TEMPLATE: 'account-disabled',
  },
  
  // Notification de suppression de compte
  ACCOUNT_DELETED: {
    SUBJECT: 'Votre compte a été supprimé',
    TEMPLATE: 'account-deleted',
  },
};

// Configuration des événements d'audit
export const AUDIT_EVENTS = {
  // Événements de connexion
  LOGIN_SUCCESS: 'login_success',
  LOGIN_FAILED: 'login_failed',
  LOGOUT: 'logout',
  SESSION_EXPIRED: 'session_expired',
  
  // Événements de compte
  REGISTRATION: 'registration',
  EMAIL_VERIFICATION: 'email_verification',
  PASSWORD_CHANGE: 'password_change',
  PASSWORD_RESET_REQUEST: 'password_reset_request',
  PASSWORD_RESET: 'password_reset',
  PROFILE_UPDATE: 'profile_update',
  AVATAR_UPDATE: 'avatar_update',
  ACCOUNT_DELETION: 'account_deletion',
  
  // Événements de sécurité
  TWO_FACTOR_ENABLED: 'two_factor_enabled',
  TWO_FACTOR_DISABLED: 'two_factor_disabled',
  TWO_FACTOR_VERIFIED: 'two_factor_verified',
  DEVICE_VERIFIED: 'device_verified',
  DEVICE_REVOKED: 'device_revoked',
  SUSPICIOUS_ACTIVITY: 'suspicious_activity',
  BRUTE_FORCE_ATTEMPT: 'brute_force_attempt',
  BRUTE_FORCE_BLOCK: 'brute_force_block',
  
  // Événements d'autorisation
  PERMISSION_DENIED: 'permission_denied',
  ROLE_CHANGED: 'role_changed',
  PERMISSIONS_UPDATED: 'permissions_updated',
};

// Configuration par défaut
export default {
  // Rôles et permissions
  ROLES,
  
  // Stratégies d'authentification
  AUTH_STRATEGIES,
  
  // Fournisseurs OAuth
  OAUTH_PROVIDERS,
  
  // Configuration des jetons
  TOKEN_CONFIG,
  
  // Configuration des cookies
  COOKIE_CONFIG,
  
  // En-têtes d'authentification
  AUTH_HEADERS,
  
  // Configuration de sécurité
  SECURITY_CONFIG,
  
  // Messages d'erreur
  ERRORS: AUTH_ERRORS,
  
  // Messages de succès
  SUCCESS: AUTH_SUCCESS,
  
  // Modèles d'emails
  EMAIL_TEMPLATES,
  
  // Événements d'audit
  AUDIT_EVENTS,
};

// Fonctions utilitaires pour l'authentification

/**
 * Vérifie si un utilisateur a un rôle spécifique
 * @param {Object} user - L'objet utilisateur
 * @param {string|Array} roles - Rôle ou tableau de rôles à vérifier
 * @returns {boolean} True si l'utilisateur a le rôle
 */
export const hasRole = (user, roles) => {
  if (!user || !user.role) return false;
  if (Array.isArray(roles)) {
    return roles.some(role => user.role === role || user.role.id === role);
  }
  return user.role === roles || user.role.id === roles;
};

/**
 * Vérifie si un utilisateur a une permission spécifique
 * @param {Object} user - L'objet utilisateur
 * @param {string|Array} permissions - Permission ou tableau de permissions à vérifier
 * @returns {boolean} True si l'utilisateur a la permission
 */
export const hasPermission = (user, permissions) => {
  if (!user) return false;
  
  // Les super administrateurs ont toutes les permissions
  if (hasRole(user, ROLES.SUPER_ADMIN.id)) return true;
  
  const userPermissions = user.permissions || [];
  
  if (Array.isArray(permissions)) {
    return permissions.every(permission => 
      userPermissions.includes(permission) || 
      (user.role && user.role.permissions && user.role.permissions.includes(permission))
    );
  }
  
  return userPermissions.includes(permissions) || 
         (user.role && user.role.permissions && user.role.permissions.includes(permissions));
};

/**
 * Vérifie si un utilisateur est authentifié
 * @param {Object} user - L'objet utilisateur
 * @returns {boolean} True si l'utilisateur est authentifié
 */
export const isAuthenticated = (user) => {
  return !!user && !!user.id && hasRole(user, [
    ROLES.SUPER_ADMIN.id,
    ROLES.ADMIN.id,
    ROLES.EDITOR.id,
    ROLES.CUSTOMER.id,
  ]);
};

/**
 * Vérifie si un utilisateur est un administrateur
 * @param {Object} user - L'objet utilisateur
 * @returns {boolean} True si l'utilisateur est un administrateur
 */
export const isAdmin = (user) => {
  return isAuthenticated(user) && hasRole(user, [
    ROLES.SUPER_ADMIN.id,
    ROLES.ADMIN.id,
  ]);
};

/**
 * Vérifie si un utilisateur est un super administrateur
 * @param {Object} user - L'objet utilisateur
 * @returns {boolean} True si l'utilisateur est un super administrateur
 */
export const isSuperAdmin = (user) => {
  return isAuthenticated(user) && hasRole(user, ROLES.SUPER_ADMIN.id);
};

/**
 * Vérifie si un utilisateur est un client
 * @param {Object} user - L'objet utilisateur
 * @returns {boolean} True si l'utilisateur est un client
 */
export const isCustomer = (user) => {
  return isAuthenticated(user) && hasRole(user, ROLES.CUSTOMER.id);
};

/**
 * Vérifie si un utilisateur est un invité
 * @param {Object} user - L'objet utilisateur
 * @returns {boolean} True si l'utilisateur est un invité
 */
export const isGuest = (user) => {
  return !user || !user.id || hasRole(user, ROLES.GUEST.id);
};

/**
 * Vérifie si un utilisateur a accès à une route protégée
 * @param {Object} user - L'objet utilisateur
 * @param {Object} route - L'objet route avec meta.roles et meta.permissions
 * @returns {boolean} True si l'utilisateur a accès à la route
 */
export const hasRouteAccess = (user, route) => {
  // Si la route n'a pas de restrictions, tout le monde y a accès
  if (!route.meta) return true;
  
  const { roles, permissions } = route.meta;
  
  // Si la route nécessite des rôles spécifiques
  if (roles && roles.length > 0) {
    if (!hasRole(user, roles)) return false;
  }
  
  // Si la route nécessite des permissions spécifiques
  if (permissions && permissions.length > 0) {
    if (!hasPermission(user, permissions)) return false;
  }
  
  return true;
};

/**
 * Génère un jeton aléatoire sécurisé
 * @param {number} length - Longueur du jeton
 * @returns {string} Jeton généré
 */
export const generateToken = (length = TOKEN_CONFIG.TOKEN_LENGTH) => {
  const array = new Uint8Array(length);
  window.crypto.getRandomValues(array);
  return Array.from(array, byte => 
    TOKEN_CONFIG.TOKEN_CHARS[byte % TOKEN_CONFIG.TOKEN_CHARS.length]
  ).join('');
};

/**
 * Vérifie si un mot de passe est valide selon les exigences de sécurité
 * @param {string} password - Le mot de passe à vérifier
 * @returns {Object} Résultat de la validation
 */
export const validatePassword = (password) => {
  const { minLength, requireUppercase, requireLowercase, requireNumbers, requireSpecialChars } = SECURITY_CONFIG.PASSWORD_REQUIREMENTS;
  const errors = [];
  
  if (password.length < minLength) {
    errors.push(`Le mot de passe doit contenir au moins ${minLength} caractères`);
  }
  
  if (requireUppercase && !/[A-Z]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins une majuscule');
  }
  
  if (requireLowercase && !/[a-z]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins une minuscule');
  }
  
  if (requireNumbers && !/\d/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins un chiffre');
  }
  
  if (requireSpecialChars && !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins un caractère spécial');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};
