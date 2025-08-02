// Vérifie si le navigateur supporte les service workers
if ('serviceWorker' in navigator) {
  // Enregistre le service worker
  window.addEventListener('load', () => {
    registerServiceWorker();
    checkForUpdates();
    initializeInstallPrompt();
  });
}

// Enregistre le service worker
function registerServiceWorker() {
  navigator.serviceWorker.register('/service-worker.js')
    .then((registration) => {
      console.log('Service Worker enregistré avec succès:', registration.scope);
      
      // Vérifie si une nouvelle version du service worker est en attente
      if (registration.waiting) {
        console.log('Nouvelle version du Service Worker en attente');
        showUpdateNotification();
      }
      
      // Écoute les mises à jour du service worker
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            console.log('Nouvelle version disponible !');
            showUpdateNotification();
          }
        });
      });
    })
    .catch((error) => {
      console.error('Échec de l\'enregistrement du Service Worker:', error);
    });
  
  // Rafraîchit la page lorsque le contrôleur change (mise à jour)
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      window.location.reload();
      refreshing = true;
    }
  });
}

// Vérifie les mises à jour du service worker
function checkForUpdates() {
  if (navigator.serviceWorker && navigator.serviceWorker.controller) {
    navigator.serviceWorker.controller.postMessage({ type: 'CHECK_FOR_UPDATES' });
  }
}

// Affiche une notification de mise à jour
function showUpdateNotification() {
  // Vérifie si la notification a déjà été affichée
  if (localStorage.getItem('updateNotificationShown') !== 'true') {
    const notification = document.createElement('div');
    notification.className = 'update-notification';
    notification.innerHTML = `
      <div class="update-notification-content">
        <p>Une nouvelle version de l'application est disponible !</p>
        <div class="update-actions">
          <button id="update-now">Mettre à jour maintenant</button>
          <button id="update-later">Plus tard</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Gestion des clics sur les boutons
    document.getElementById('update-now').addEventListener('click', () => {
      if (navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
      }
      notification.remove();
      localStorage.setItem('updateNotificationShown', 'false');
    });
    
    document.getElementById('update-later').addEventListener('click', () => {
      notification.remove();
      localStorage.setItem('updateNotificationShown', 'true');
      // Réaffiche la notification après 24h
      setTimeout(() => {
        localStorage.setItem('updateNotificationShown', 'false');
      }, 24 * 60 * 60 * 1000);
    });
    
    // Ajoute des styles pour la notification
    const style = document.createElement('style');
    style.textContent = `
      .update-notification {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #fff;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        padding: 16px;
        max-width: 90%;
        width: 400px;
        z-index: 1000;
        animation: slideUp 0.3s ease-out;
      }
      
      .update-notification p {
        margin: 0 0 16px;
        color: #333;
      }
      
      .update-actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
      }
      
      .update-actions button {
        padding: 8px 16px;
        border: none;
        border-radius: 4px;
        font-weight: 500;
        cursor: pointer;
        transition: background-color 0.2s;
      }
      
      #update-now {
        background-color: #4a90e2;
        color: white;
      }
      
      #update-now:hover {
        background-color: #3a7bc8;
      }
      
      #update-later {
        background-color: #f5f5f5;
        color: #333;
      }
      
      #update-later:hover {
        background-color: #e0e0e0;
      }
      
      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translate(-50%, 20px);
        }
        to {
          opacity: 1;
          transform: translate(-50%, 0);
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// Gère l'installation de l'application
let deferredPrompt;

function initializeInstallPrompt() {
  // Événement déclenché lorsque le navigateur souhaite afficher l'invite d'installation
  window.addEventListener('beforeinstallprompt', (e) => {
    // Empêche le navigateur d'afficher automatiquement l'invite
    e.preventDefault();
    // Stocke l'événement pour une utilisation ultérieure
    deferredPrompt = e;
    
    // Affiche un bouton d'installation personnalisé
    showInstallButton();
  });
  
  // Vérifie si l'application est déjà installée
  window.addEventListener('appinstalled', () => {
    console.log('Application installée avec succès !');
    // Cache le bouton d'installation
    const installButton = document.getElementById('install-app');
    if (installButton) {
      installButton.style.display = 'none';
    }
  });
}

// Affiche un bouton d'installation personnalisé
function showInstallButton() {
  // Vérifie si le bouton n'existe pas déjà
  if (!document.getElementById('install-app')) {
    const installButton = document.createElement('button');
    installButton.id = 'install-app';
    installButton.className = 'install-button';
    installButton.innerHTML = 'Installer l\'application';
    installButton.title = 'Installer l\'application';
    
    // Ajoute le bouton à la page (par exemple, dans l'en-tête)
    const header = document.querySelector('header');
    if (header) {
      header.appendChild(installButton);
    } else {
      document.body.insertBefore(installButton, document.body.firstChild);
    }
    
    // Ajoute des styles pour le bouton
    const style = document.createElement('style');
    style.textContent = `
      .install-button {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #4a90e2;
        color: white;
        border: none;
        border-radius: 30px;
        padding: 10px 20px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 8px;
        transition: all 0.2s;
      }
      
      .install-button:hover {
        background-color: #3a7bc8;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
      }
      
      .install-button:active {
        transform: translateY(0);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      }
      
      .install-button::before {
        content: '↓';
        font-size: 16px;
      }
    `;
    document.head.appendChild(style);
    
    // Gère le clic sur le bouton d'installation
    installButton.addEventListener('click', async () => {
      if (deferredPrompt) {
        // Affiche l'invite d'installation
        deferredPrompt.prompt();
        // Attend la réponse de l'utilisateur
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`Résultat de l'installation: ${outcome}`);
        // Réinitialise la variable pour les futures installations
        deferredPrompt = null;
        // Cache le bouton après l'installation
        installButton.style.display = 'none';
      }
    });
  }
}

// Vérifie si l'application est en mode hors ligne
function checkOfflineStatus() {
  if (!navigator.onLine) {
    showOfflineNotification();
  }
  
  window.addEventListener('online', () => {
    console.log('Connexion rétablie');
    hideOfflineNotification();
  });
  
  window.addEventListener('offline', () => {
    console.log('Mode hors ligne activé');
    showOfflineNotification();
  });
}

// Affiche une notification de mode hors ligne
function showOfflineNotification() {
  if (!document.getElementById('offline-notification')) {
    const notification = document.createElement('div');
    notification.id = 'offline-notification';
    notification.textContent = 'Vous êtes actuellement hors ligne. Certaines fonctionnalités peuvent être limitées.';
    
    // Ajoute des styles
    const style = document.createElement('style');
    style.textContent = `
      #offline-notification {
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background-color: #ffeb3b;
        color: #333;
        text-align: center;
        padding: 12px;
        font-size: 14px;
        z-index: 9999;
        animation: slideUp 0.3s ease-out;
      }
      
      @keyframes slideUp {
        from {
          transform: translateY(100%);
        }
        to {
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);
    document.body.appendChild(notification);
  }
}

// Cache la notification de mode hors ligne
function hideOfflineNotification() {
  const notification = document.getElementById('offline-notification');
  if (notification) {
    notification.style.animation = 'slideDown 0.3s ease-out';
    notification.addEventListener('animationend', () => {
      notification.remove();
    });
    
    // Ajoute l'animation de sortie
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideDown {
        from {
          transform: translateY(0);
        }
        to {
          transform: translateY(100%);
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// Initialise la vérification de la connexion
checkOfflineStatus();

// Fonction pour demander la permission des notifications
function requestNotificationPermission() {
  if ('Notification' in window) {
    Notification.requestPermission().then((permission) => {
      if (permission === 'granted') {
        console.log('Permission accordée pour les notifications');
      } else {
        console.log('Permission refusée pour les notifications');
      }
    });
  }
}

// Demande la permission des notifications après l'interaction de l'utilisateur
document.addEventListener('DOMContentLoaded', () => {
  // Demande la permission après un délai ou une interaction utilisateur
  setTimeout(() => {
    requestNotificationPermission();
  }, 5000);
  
  // Ou après un événement utilisateur, comme un clic sur un bouton
  const notificationButton = document.createElement('button');
  notificationButton.textContent = 'Activer les notifications';
  notificationButton.style.position = 'fixed';
  notificationButton.style.bottom = '80px';
  notificationButton.style.right = '20px';
  notificationButton.style.zIndex = '1000';
  notificationButton.style.padding = '10px 20px';
  notificationButton.style.borderRadius = '30px';
  notificationButton.style.border = 'none';
  notificationButton.style.backgroundColor = '#4a90e2';
  notificationButton.style.color = 'white';
  notificationButton.style.cursor = 'pointer';
  notificationButton.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
  notificationButton.style.transition = 'all 0.2s';
  notificationButton.addEventListener('mouseover', () => {
    notificationButton.style.transform = 'translateY(-2px)';
    notificationButton.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.25)';
  });
  notificationButton.addEventListener('mouseout', () => {
    notificationButton.style.transform = 'translateY(0)';
    notificationButton.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
  });
  notificationButton.addEventListener('click', requestNotificationPermission);
  
  // Ajoute le bouton à la page
  document.body.appendChild(notificationButton);
});
