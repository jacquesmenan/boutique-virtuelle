 // Importation de la configuration (ES modules non supportés dans les SW, utilisation d'importScripts)
importScripts('/sw-config.js');

// Installation du Service Worker
self.addEventListener('install', (event) => {
  log('info', 'Installation du Service Worker en cours...');
  
  // Force l'activation immédiate du nouveau Service Worker
  self.skipWaiting();
  
  // Mise en cache des ressources statiques
  event.waitUntil(
    caches.open(SW_CONFIG.CACHE_NAME)
      .then((cache) => {
        log('info', 'Mise en cache des ressources statiques');
        return cache.addAll(SW_CONFIG.PRECACHE_ASSETS);
      })
      .then(() => {
        log('info', 'Ressources mises en cache avec succès');
        return self.skipWaiting();
      })
  );
});

// Activation du Service Worker
self.addEventListener('activate', (event) => {
  log('info', 'Activation du Service Worker');
  
  // Prendre le contrôle de tous les clients immédiatement
  event.waitUntil(
    Promise.all([
      // Nettoyer les anciens caches
      cleanupCaches(),
      // Prendre le contrôle de tous les clients
      self.clients.claim()
    ])
  );
});

// Gestion des requêtes réseau
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Ignorer les requêtes non-GET et les requêtes vers des domaines externes
  if (request.method !== 'GET' || !url.origin.startsWith(self.location.origin)) {
    return;
  }
  
  // Vérifier si la requête correspond à un modèle de cache dynamique
  const cacheConfig = SW_CONFIG.DYNAMIC_CACHE.find(config => 
    config.path.test(url.pathname)
  );
  
  if (cacheConfig) {
    // Utiliser la stratégie de cache configurée
    event.respondWith(
      CACHE_STRATEGIES[cacheConfig.strategy || SW_CONFIG.STRATEGY](
        request, 
        cacheConfig.cacheName || SW_CONFIG.CACHE_NAME
      )
    );
  } else {
    // Stratégie par défaut : network-first avec fallback au cache
    event.respondWith(
      CACHE_STRATEGIES['network-first'](request, SW_CONFIG.CACHE_NAME)
        .catch(() => caches.match(request))
    );
  }
});

// Gestion des messages du client
self.addEventListener('message', (event) => {
  const { type, payload } = event.data || {};
  
  switch (type) {
    case 'SKIP_WAITING':
      self.skipWaiting();
      break;
      
    case 'CLEAR_CACHE':
      cleanupCaches();
      break;
      
    case 'GET_CACHE_STATS':
      event.ports[0].postMessage({
        cacheName: SW_CONFIG.CACHE_NAME,
        precachedAssets: SW_CONFIG.PRECACHE_ASSETS.length,
        dynamicCaches: SW_CONFIG.DYNAMIC_CACHE.length
      });
      break;
      
    default:
      log('debug', 'Message non géré:', type, payload);
  }
});

// Gestion des notifications push
self.addEventListener('push', (event) => {
  if (!SW_CONFIG.NOTIFICATIONS.ENABLED) return;
  
  let notificationData;
  
  try {
    notificationData = event.data ? event.data.json() : null;
  } catch (error) {
    log('error', 'Erreur lors de la lecture des données de notification:', error);
    return;
  }
  
  const notificationOptions = {
    ...SW_CONFIG.NOTIFICATIONS.DEFAULT_OPTIONS,
    ...(notificationData?.options || {})
  };
  
  event.waitUntil(
    self.registration.showNotification(
      notificationData?.title || SW_CONFIG.NOTIFICATIONS.DEFAULT_TITLE,
      notificationOptions
    )
  );
});

// Gestion des clics sur les notifications
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  const { notification, action } = event;
  const { data } = notification;
  
  // Gérer les actions personnalisées
  if (action === 'view-order' && data?.orderId) {
    event.waitUntil(
      clients.openWindow(`/orders/${data.orderId}`)
    );
  } else if (action === 'dismiss') {
    // Ne rien faire, la notification est déjà fermée
  } else {
    // Action par défaut : ouvrir l'application
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Synchronisation en arrière-plan
if (SW_CONFIG.BACKGROUND_SYNC.ENABLED && 'SyncManager' in self) {
  self.addEventListener('sync', (event) => {
    if (event.tag === SW_CONFIG.BACKGROUND_SYNC.QUEUE_NAME) {
      log('info', 'Synchronisation en arrière-plan déclenchée');
      // Implémenter la logique de synchronisation ici
    }
  });
}

// Gestion de la connexion réseau
self.addEventListener('offline', () => {
  log('info', 'Mode hors ligne détecté');
  // Envoyer un message à tous les clients
  self.clients.matchAll().then(clients => {
    clients.forEach(client => {
      sendMessageToClient(client, { type: 'NETWORK_STATUS', online: false });
    });
  });
});

self.addEventListener('online', () => {
  log('info', 'Connexion réseau rétablie');
  // Envoyer un message à tous les clients
  self.clients.matchAll().then(clients => {
    clients.forEach(client => {
      sendMessageToClient(client, { type: 'NETWORK_STATUS', online: true });
    });
  });
});

// Fonction utilitaire pour nettoyer les anciennes entrées de cache
async function cleanupOldCacheEntries(cacheName, maxAge) {
  const cache = await caches.open(cacheName);
  const requests = await cache.keys();
  const now = Date.now();
  
  const cleanupPromises = requests.map(async (request) => {
    const response = await cache.match(request);
    if (!response) return;
    
    const dateHeader = response.headers.get('date');
    if (!dateHeader) return;
    
    const responseDate = new Date(dateHeader).getTime();
    const age = (now - responseDate) / 1000; // en secondes
    
    if (age > maxAge) {
      return cache.delete(request);
    }
  });
  
  await Promise.all(cleanupPromises);
}

// Nettoyage périodique des caches
if (SW_CONFIG.MAX_AGE > 0) {
  // Nettoyer au démarrage
  cleanupOldCacheEntries(SW_CONFIG.CACHE_NAME, SW_CONFIG.MAX_AGE);
  
  // Nettoyer toutes les heures
  setInterval(() => {
    cleanupOldCacheEntries(SW_CONFIG.CACHE_NAME, SW_CONFIG.MAX_AGE);
  }, 60 * 60 * 1000);
}
