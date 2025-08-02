import authService from './authService';

// Définition des routes protégées et des rôles requis
const protectedRoutes = {
    '/admin': ['admin'],
    '/profile': ['user', 'admin'],
    '/checkout': ['user', 'admin'],
    '/orders': ['user', 'admin']
};

// Initialisation de la protection des routes
export function initRouteProtection() {
    // Vérifie l'accès à chaque changement de route
    window.addEventListener('popstate', checkCurrentRouteAccess);
    checkCurrentRouteAccess();
}

// Vérifie si l'utilisateur a accès à la route actuelle
export function checkRouteAccessForPath(path) {
    const user = authService.getCurrentUser();
    const userRole = user ? user.role : 'guest';
    
    // Vérifie si la route est protégée
    const route = Object.keys(protectedRoutes).find(route => path.startsWith(route));
    
    if (route) {
        const allowedRoles = protectedRoutes[route];
        
        // Si l'utilisateur n'a pas le rôle requis
        if (!allowedRoles.includes(userRole)) {
            return {
                hasAccess: false,
                message: 'Accès non autorisé. Veuillez vous connecter avec un compte approprié.',
                redirect: userRole === 'guest' ? '/login' : '/'
            };
        }
    }
    
    return { hasAccess: true };
}

// Vérifie l'accès à la route actuelle et redirige si nécessaire
function checkCurrentRouteAccess() {
    const currentPath = window.location.pathname;
    const accessCheck = checkRouteAccessForPath(currentPath);
    
    if (!accessCheck.hasAccess) {
        if (accessCheck.message) {
            sessionStorage.setItem('authMessage', accessCheck.message);
        }
        window.location.href = accessCheck.redirect || '/';
    }
}

// Exporte la fonction de vérification d'accès
export default {
    initRouteProtection,
    checkRouteAccessForPath
};
