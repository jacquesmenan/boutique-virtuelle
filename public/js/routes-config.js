// Configuration des routes de l'application
const routes = {
    // Pages principales
    '/': {
        template: '/index.html',
        title: 'Accueil | Ma Boutique',
        description: 'Découvrez notre sélection de produits de qualité à des prix imbattables.'
    },
    '/cart': {
        template: '/cart.html',
        title: 'Panier | Ma Boutique',
        description: 'Votre panier d\'achat. Passez à la caisse pour finaliser votre commande.'
    },
    '/checkout': {
        template: '/checkout.html',
        title: 'Paiement | Ma Boutique',
        description: 'Finalisez votre commande en toute sécurité.'
    },
    '/order-confirmation': {
        template: '/order-confirmation.html',
        title: 'Confirmation de commande | Ma Boutique',
        description: 'Merci pour votre commande ! Voici les détails de votre achat.'
    },
    '/products': {
        template: '/products.html',
        title: 'Nos Produits | Ma Boutique',
        description: 'Parcourez notre catalogue de produits soigneusement sélectionnés.'
    },
    '/product': {
        template: '/product-detail.html',
        title: 'Détail du produit | Ma Boutique',
        description: 'Découvrez les détails de ce produit.'
    },
    
    // Pages secondaires
    '/about': {
        template: '/about.html',
        title: 'À Propos | Ma Boutique',
        description: 'Découvrez notre histoire et notre engagement envers la qualité.'
    },
    '/contact': {
        template: '/contact.html',
        title: 'Contact | Ma Boutique',
        description: 'Contactez-nous pour toute question ou demande d\'information.'
    },
    '/faq': {
        template: '/faq.html',
        title: 'FAQ | Ma Boutique',
        description: 'Trouvez des réponses aux questions fréquemment posées.'
    },
    
    // Pages de compte
    '/login': {
        template: '/auth/login.html',
        title: 'Connexion | Mon Compte',
        description: 'Connectez-vous à votre compte pour accéder à vos commandes et préférences.'
    },
    '/register': {
        template: '/auth/register.html',
        title: 'Créer un compte | Mon Compte',
        description: 'Créez un compte pour profiter d\'une expérience personnalisée.'
    },
    '/account': {
        template: '/account/dashboard.html',
        title: 'Mon Compte | Tableau de bord',
        description: 'Gérez vos informations personnelles et suivez vos commandes.',
        requiresAuth: true
    },
    '/account/orders': {
        template: '/account/orders.html',
        title: 'Mes Commandes | Mon Compte',
        description: 'Consultez l\'historique de vos commandes.',
        requiresAuth: true
    },
    
    // Pages d'erreur
    '404': {
        template: '/404.html',
        title: 'Page non trouvée | Erreur 404',
        description: 'La page que vous recherchez n\'existe pas ou a été déplacée.'
    },
    '500': {
        template: '/500.html',
        title: 'Erreur serveur | Erreur 500',
        description: 'Une erreur est survenue sur notre serveur. Veuillez réessayer plus tard.'
    }
};

// Fonction pour récupérer la configuration d'une route
function getRouteConfig(path) {
    // Vérifier si la route exacte existe
    if (routes[path]) {
        return routes[path];
    }
    
    // Vérifier les routes dynamiques (comme /product/:id)
    if (path.startsWith('/product/')) {
        return routes['/product'];
    }
    
    // Gérer les sous-routes du compte
    if (path.startsWith('/account/')) {
        return routes['/account'];
    }
    
    // Retourner la page 404 si aucune route ne correspond
    return routes['404'];
}

// Fonction pour mettre à jour le titre et la méta description de la page
function updatePageMetadata(config) {
    document.title = config.title;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.name = 'description';
        document.head.appendChild(metaDescription);
    }
    metaDescription.content = config.description;
    
    // Mettre à jour les balises Open Graph pour le partage sur les réseaux sociaux
    updateOpenGraphTags(config);
}

// Fonction pour mettre à jour les balises Open Graph
function updateOpenGraphTags(config) {
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    
    if (ogTitle) ogTitle.content = config.title;
    if (ogDescription) ogDescription.content = config.description;
    if (ogUrl) ogUrl.content = window.location.href;
}

// Fonction pour charger le contenu de la page
async function loadPageContent(template) {
    try {
        const response = await fetch(template);
        if (!response.ok) {
            throw new Error('Page non trouvée');
        }
        
        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        // Récupérer le contenu principal
        const mainContent = doc.querySelector('main') || doc.body;
        
        // Mettre à jour le contenu de la page
        const app = document.getElementById('app');
        if (app) {
            app.innerHTML = mainContent.innerHTML;
        } else {
            document.body.innerHTML = mainContent.innerHTML;
        }
        
        // Exécuter les scripts de la page
        const scripts = doc.querySelectorAll('script');
        scripts.forEach(script => {
            const newScript = document.createElement('script');
            if (script.src) {
                newScript.src = script.src;
            } else {
                newScript.textContent = script.textContent;
            }
            document.body.appendChild(newScript);
        });
        
        return true;
    } catch (error) {
        console.error('Erreur lors du chargement de la page:', error);
        return false;
    }
}

// Gestionnaire de navigation
async function handleNavigation() {
    const path = window.location.pathname;
    const config = getRouteConfig(path);
    
    // Vérifier si l'authentification est requise
    if (config.requiresAuth && !isAuthenticated()) {
        window.location.href = '/login';
        return;
    }
    
    // Mettre à jour les métadonnées de la page
    updatePageMetadata(config);
    
    // Charger le contenu de la page
    const success = await loadPageContent(config.template);
    
    if (!success) {
        // Rediriger vers la page 404 si le chargement échoue
        window.location.href = '/404';
    }
}

// Vérifier si l'utilisateur est authentifié
function isAuthenticated() {
    // Dans une application réelle, vérifier le jeton d'authentification
    return localStorage.getItem('authToken') !== null;
}

// Initialisation du routeur
function initRouter() {
    // Gérer la navigation initiale
    handleNavigation();
    
    // Intercepter les clics sur les liens internes
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        
        if (link && link.href && link.hostname === window.location.hostname) {
            e.preventDefault();
            const href = link.getAttribute('href');
            
            // Mettre à jour l'URL sans recharger la page
            window.history.pushState({}, '', href);
            
            // Gérer la navigation
            handleNavigation();
        }
    });
    
    // Gérer les événements de navigation arrière/avant
    window.addEventListener('popstate', handleNavigation);
}

// Exporter les fonctions nécessaires
window.Router = {
    init: initRouter,
    navigate: (path) => {
        window.history.pushState({}, '', path);
        handleNavigation();
    },
    getCurrentRoute: () => window.location.pathname
};

// Initialiser le routeur lorsque le DOM est chargé
document.addEventListener('DOMContentLoaded', initRouter);
