// Configuration du Service Worker
export const SW_CONFIG = {
  // Nom du cache
  CACHE_NAME: 'reineshop-cache-v1',
  
  // Stratégie de mise en cache (cache-first, network-first, etc.)
  STRATEGY: 'cache-first',
  
  // Durée de vie du cache en secondes (7 jours par défaut)
  MAX_AGE: 7 * 24 * 60 * 60,
  
  // Fichiers à mettre en cache lors de l'installation
  PRECACHE_ASSETS: [
    '/',
    '/index.html',
    '/cart.html',
    '/checkout.html',
    '/product-detail.html',
    '/404.html',
    '/manifest.json',
    '/sitemap.xml',
    '/robots.txt',
    '/css/style.css',
    '/css/cart.css',
    '/css/checkout.css',
    '/css/product-detail.css',
    '/js/script.js',
    '/js/cart.js',
    '/js/checkout.js',
    '/js/product-detail.js',
    '/js/auth.js',
    '/js/pwa.js',
    '/icons/icon-72x72.png',
    '/icons/icon-96x96.png',
    '/icons/icon-128x128.png',
    '/icons/icon-144x144.png',
    '/icons/icon-152x152.png',
    '/icons/icon-192x192.png',
    '/icons/icon-384x384.png',
    '/icons/icon-512x512.png',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
    'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap'
  ],
  
  // Chemins à mettre en cache dynamiquement (API, images, etc.)
  DYNAMIC_CACHE: [
    { 
      path: /^\/api\//, 
      strategy: 'network-first',
      cacheName: 'api-cache',
      options: {
        maxEntries: 50,
        maxAgeSeconds: 24 * 60 * 60 // 24 heures
      }
    },
    { 
      path: /\.(?:png|jpg|jpeg|svg|gif|webp)$/, 
      strategy: 'cache-first',
      cacheName: 'images-cache',
      options: {
        maxEntries: 100,
        maxAgeSeconds: 30 * 24 * 60 * 60 // 30 jours
      }
    },
    { 
      path: /^\/products\//, 
      strategy: 'stale-while-revalidate',
      cacheName: 'products-cache',
      options: {
        maxEntries: 100,
        maxAgeSeconds: 24 * 60 * 60 // 24 heures
      }
    }
  ],
  
  // Paramètres des notifications push
  NOTIFICATIONS: {
    ENABLED: true,
    DEFAULT_TITLE: 'ReineShop',
    DEFAULT_OPTIONS: {
      body: 'Nouvelle notification de ReineShop',
      icon: '/icons/icon-192x192.png',
      badge: '/icons/icon-96x96.png',
      vibrate: [200, 100, 200, 100, 200, 100, 200],
      tag: 'reineshop-notification'
    },
    PUSH_EVENTS: {
      ORDER_CONFIRMATION: {
        title: 'Commande confirmée !',
        body: 'Votre commande #%ORDER_ID% a été confirmée.'
      },
      ORDER_SHIPPED: {
        title: 'Commande expédiée',
        body: 'Votre commande #%ORDER_ID% a été expédiée.'
      },
      PROMOTION: {
        title: 'Promotion spéciale !',
        body: 'Profitez de %DISCOUNT% de réduction sur une sélection de produits !',
        requireInteraction: true
      }
    }
  },
  
  // Paramètres de synchronisation en arrière-plan
  BACKGROUND_SYNC: {
    ENABLED: true,
    QUEUE_NAME: 'reineshop-queue',
    SYNC_INTERVAL: 5 * 60 * 1000, // 5 minutes
    MAX_RETRY_ATTEMPTS: 3
  },
  
  // Paramètres de préchargement
  PRELOAD: {
    ENABLED: true,
    PAGES: ['/cart', '/checkout', '/products'],
    STRATEGY: 'prefetch' // 'prefetch' ou 'prerender'
  },
  
  // Paramètres de performance
  PERFORMANCE: {
    ENABLE_OFFLINE_ANALYTICS: true,
    ENABLE_RESOURCE_TIMING: true,
    ENABLE_NAVIGATION_TIMING: true
  },
  
  // Paramètres de débogage
  DEBUG: {
    ENABLED: process.env.NODE_ENV !== 'production',
    LOG_LEVEL: 'debug' // 'error', 'warn', 'info', 'debug', 'log'
  }
};

// Stratégies de mise en cache disponibles
export const CACHE_STRATEGIES = {
  'cache-first': async (request, cacheName) => {
    const cache = await caches.open(cacheName);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    try {
      const networkResponse = await fetch(request);
      
      if (networkResponse.ok) {
        cache.put(request, networkResponse.clone());
      }
      
      return networkResponse;
    } catch (error) {
      return Response.error();
    }
  },
  
  'network-first': async (request, cacheName) => {
    try {
      const networkResponse = await fetch(request);
      
      if (networkResponse.ok) {
        const cache = await caches.open(cacheName);
        cache.put(request, networkResponse.clone());
      }
      
      return networkResponse;
    } catch (error) {
      const cache = await caches.open(cacheName);
      const cachedResponse = await cache.match(request);
      
      if (cachedResponse) {
        return cachedResponse;
      }
      
      return Response.error();
    }
  },
  
  'stale-while-revalidate': async (request, cacheName) => {
    const cache = await caches.open(cacheName);
    const cachedResponse = await cache.match(request);
    
    // Renvoie immédiatement la réponse en cache si elle existe
    const fetchPromise = fetch(request).then(async (networkResponse) => {
      if (networkResponse.ok) {
        cache.put(request, networkResponse.clone());
      }
    });
    
    return cachedResponse || fetchPromise.then(() => caches.match(request));
  }
};

// Fonction utilitaire pour logger les messages
export function log(level, ...args) {
  if (!SW_CONFIG.DEBUG.ENABLED) return;
  
  const timestamp = new Date().toISOString();
  const message = `[ServiceWorker] [${timestamp}] ${args.join(' ')}`;
  
  switch (level) {
    case 'error':
      console.error(message);
      break;
    case 'warn':
      console.warn(message);
      break;
    case 'info':
      console.info(message);
      break;
    case 'debug':
      console.debug(message);
      break;
    default:
      console.log(message);
  }
}

// Fonction utilitaire pour envoyer des messages au client
export function sendMessageToClient(client, message) {
  return new Promise((resolve, reject) => {
    const messageChannel = new MessageChannel();
    
    messageChannel.port1.onmessage = (event) => {
      if (event.data.error) {
        reject(event.data.error);
      } else {
        resolve(event.data);
      }
    };
    
    client.postMessage(message, [messageChannel.port2]);
  });
}

// Fonction utilitaire pour nettoyer les caches obsolètes
export async function cleanupCaches() {
  const cacheNames = await caches.keys();
  const currentCacheName = SW_CONFIG.CACHE_NAME;
  
  await Promise.all(
    cacheNames
      .filter((cacheName) => cacheName !== currentCacheName)
      .map((cacheName) => caches.delete(cacheName))
  );
  
  log('info', 'Nettoyage des caches obsolètes terminé');
}
