/**
 * Configuration des ressources graphiques de l'application
 * Ce fichier centralise tous les chemins d'accès aux images et icônes
 */

export const ICONS = {
  // Icônes de l'application
  APP: {
    LOGO: '/icons/logo.svg',
    FAVICON: '/icons/favicon.ico',
    APPLE_TOUCH: '/icons/apple-touch-icon.png',
    MASK_ICON: '/icons/safari-pinned-tab.svg',
    MSAPPLICATION: '/icons/mstile-150x150.png',
  },
  
  // Icônes PWA (Progressive Web App)
  PWA: {
    ICON_72: '/icons/icon-72x72.png',
    ICON_96: '/icons/icon-96x96.png',
    ICON_128: '/icons/icon-128x128.png',
    ICON_144: '/icons/icon-144x144.png',
    ICON_152: '/icons/icon-152x152.png',
    ICON_192: '/icons/icon-192x192.png',
    ICON_384: '/icons/icon-384x384.png',
    ICON_512: '/icons/icon-512x512.png',
  },
  
  // Icônes de l'interface utilisateur
  UI: {
    CART: '/icons/cart.svg',
    USER: '/icons/user.svg',
    SEARCH: '/icons/search.svg',
    HEART: '/icons/heart.svg',
    STAR: '/icons/star.svg',
    STAR_FILLED: '/icons/star-filled.svg',
    STAR_HALF: '/icons/star-half.svg',
    CHEVRON_RIGHT: '/icons/chevron-right.svg',
    CHEVRON_LEFT: '/icons/chevron-left.svg',
    CHEVRON_DOWN: '/icons/chevron-down.svg',
    CHEVRON_UP: '/icons/chevron-up.svg',
    MENU: '/icons/menu.svg',
    CLOSE: '/icons/close.svg',
    FILTER: '/icons/filter.svg',
    SORT: '/icons/sort.svg',
    GRID: '/icons/grid.svg',
    LIST: '/icons/list.svg',
    CHECK: '/icons/check.svg',
    PLUS: '/icons/plus.svg',
    MINUS: '/icons/minus.svg',
    TRASH: '/icons/trash.svg',
    EDIT: '/icons/edit.svg',
    DELETE: '/icons/delete.svg',
    INFO: '/icons/info.svg',
    WARNING: '/icons/warning.svg',
    ERROR: '/icons/error.svg',
    SUCCESS: '/icons/success.svg',
    LOADING: '/icons/loading.svg',
  },
  
  // Icônes de paiement
  PAYMENT: {
    VISA: '/icons/payment/visa.svg',
    MASTERCARD: '/icons/payment/mastercard.svg',
    PAYPAL: '/icons/payment/paypal.svg',
    APPLE_PAY: '/icons/payment/apple-pay.svg',
    GOOGLE_PAY: '/icons/payment/google-pay.svg',
    AMEX: '/icons/payment/amex.svg',
    DISCOVER: '/icons/payment/discover.svg',
  },
  
  // Icônes de réseaux sociaux
  SOCIAL: {
    FACEBOOK: '/icons/social/facebook.svg',
    TWITTER: '/icons/social/twitter.svg',
    INSTAGRAM: '/icons/social/instagram.svg',
    PINTEREST: '/icons/social/pinterest.svg',
    YOUTUBE: '/icons/social/youtube.svg',
    LINKEDIN: '/icons/social/linkedin.svg',
  },
};

export const IMAGES = {
  // Images de l'application
  APP: {
    HERO: '/images/hero.jpg',
    HERO_MOBILE: '/images/hero-mobile.jpg',
    LOGO: '/images/logo.png',
    LOGO_WHITE: '/images/logo-white.png',
    LOGO_BLACK: '/images/logo-black.png',
    PLACEHOLDER: '/images/placeholder.jpg',
    NOT_FOUND: '/images/404.jpg',
    MAINTENANCE: '/images/maintenance.jpg',
    COMING_SOON: '/images/coming-soon.jpg',
  },
  
  // Catégories de produits
  CATEGORIES: {
    ELECTRONICS: '/images/categories/electronics.jpg',
    CLOTHING: '/images/categories/clothing.jpg',
    BOOKS: '/images/categories/books.jpg',
    HOME: '/images/categories/home.jpg',
    BEAUTY: '/images/categories/beauty.jpg',
    SPORTS: '/images/categories/sports.jpg',
    TOYS: '/images/categories/toys.jpg',
    AUTOMOTIVE: '/images/categories/automotive.jpg',
  },
  
  // Bannières promotionnelles
  BANNERS: {
    BANNER_1: '/images/banners/banner-1.jpg',
    BANNER_2: '/images/banners/banner-2.jpg',
    BANNER_3: '/images/banners/banner-3.jpg',
    BANNER_4: '/images/banners/banner-4.jpg',
  },
  
  // Avantages/avantages
  BENEFITS: {
    FREE_SHIPPING: '/images/benefits/free-shipping.svg',
    MONEY_BACK: '/images/benefits/money-back.svg',
    SECURE_PAYMENT: '/images/benefits/secure-payment.svg',
    SUPPORT: '/images/benefits/support.svg',
  },
  
  // Marques
  BRANDS: {
    BRAND_1: '/images/brands/brand-1.png',
    BRAND_2: '/images/brands/brand-2.png',
    BRAND_3: '/images/brands/brand-3.png',
    BRAND_4: '/images/brands/brand-4.png',
    BRAND_5: '/images/brands/brand-5.png',
  },
};

// Configuration des tailles d'images
export const IMAGE_SIZES = {
  THUMBNAIL: {
    WIDTH: 100,
    HEIGHT: 100,
  },
  SMALL: {
    WIDTH: 300,
    HEIGHT: 300,
  },
  MEDIUM: {
    WIDTH: 600,
    HEIGHT: 600,
  },
  LARGE: {
    WIDTH: 1200,
    HEIGHT: 630,
  },
  HERO: {
    WIDTH: 1920,
    HEIGHT: 1080,
  },
};

// Configuration des formats d'images supportés
export const IMAGE_FORMATS = [
  'image/webp',
  'image/jpeg',
  'image/png',
  'image/avif',
];

// Configuration des tailles d'icônes
export const ICON_SIZES = [16, 24, 32, 48, 64, 96, 128, 192, 256, 384, 512];

// Configuration des couleurs de l'application
export const COLORS = {
  PRIMARY: '#4a90e2',
  SECONDARY: '#f5f5f5',
  ACCENT: '#ff6b6b',
  SUCCESS: '#4caf50',
  WARNING: '#ff9800',
  ERROR: '#f44336',
  INFO: '#2196f3',
  TEXT: {
    PRIMARY: '#212121',
    SECONDARY: '#757575',
    DISABLED: '#9e9e9e',
    HINT: '#bdbdbd',
  },
  BACKGROUND: {
    DEFAULT: '#ffffff',
    PAPER: '#f5f5f5',
    DARK: '#212121',
  },
  BORDER: '#e0e0e0',
  DIVIDER: 'rgba(0, 0, 0, 0.12)',
};

// Configuration des polices
export const TYPOGRAPHY = {
  FONT_FAMILY: '"Roboto", "Helvetica", "Arial", sans-serif',
  FONT_FAMILY_MONO: '"Roboto Mono", "Courier New", monospace',
  FONT_WEIGHT_LIGHT: 300,
  FONT_WEIGHT_REGULAR: 400,
  FONT_WEIGHT_MEDIUM: 500,
  FONT_WEIGHT_BOLD: 700,
  FONT_SIZE: 16,
  LINE_HEIGHT: 1.5,
  LETTER_SPACING: '0.00938em',
};

// Configuration des espacements
export const SPACING = {
  XS: 4,
  SM: 8,
  MD: 16,
  LG: 24,
  XL: 32,
  XXL: 48,
  XXXL: 64,
};

// Configuration des bordures
export const BORDERS = {
  RADIUS: {
    SM: 4,
    MD: 8,
    LG: 12,
    XL: 16,
    ROUND: '50%',
  },
  WIDTH: {
    THIN: 1,
    MEDIUM: 2,
    THICK: 4,
  },
  STYLE: 'solid',
};

// Configuration des ombres
export const SHADOWS = {
  XS: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
  SM: '0 3px 6px rgba(0,0,0,0.16), 0 3px 6px rgba(0,0,0,0.23)',
  MD: '0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23)',
  LG: '0 14px 28px rgba(0,0,0,0.25), 0 10px 10px rgba(0,0,0,0.22)',
  XL: '0 19px 38px rgba(0,0,0,0.30), 0 15px 12px rgba(0,0,0,0.22)',
  INNER: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  NONE: 'none',
};

// Configuration des transitions
export const TRANSITIONS = {
  DURATION: {
    SHORTEST: 150,
    SHORTER: 200,
    SHORT: 250,
    STANDARD: 300,
    COMPLEX: 375,
    ENTERING: 225,
    LEAVING: 195,
  },
  EASING: {
    EASE_IN_OUT: 'cubic-bezier(0.4, 0, 0.2, 1)',
    EASE_OUT: 'cubic-bezier(0.0, 0, 0.2, 1)',
    EASE_IN: 'cubic-bezier(0.4, 0, 1, 1)',
    SHARP: 'cubic-bezier(0.4, 0, 0.6, 1)',
  },
};

// Configuration du thème
export const THEME = {
  COLORS,
  TYPOGRAPHY,
  SPACING,
  BORDERS,
  SHADOWS,
  TRANSITIONS,
};

export default {
  ICONS,
  IMAGES,
  IMAGE_SIZES,
  IMAGE_FORMATS,
  ICON_SIZES,
  THEME,
};
