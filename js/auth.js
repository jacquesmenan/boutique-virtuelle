// Import du service d'authentification
import authService from './services/authService';

// Gestion de l'authentification
class Auth {
    constructor() {
        this.currentUser = authService.getCurrentUser();
        this.initEventListeners();
        this.updateUI();
    }

    // Initialiser les écouteurs d'événements
    initEventListeners() {
        // Écouteurs pour la modale d'authentification
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('auth-btn')) {
                this.toggleAuthModal();
            }
            if (e.target.classList.contains('close') || e.target.classList.contains('modal')) {
                this.closeAuthModal();
            }
            if (e.target.closest('.auth-form')) {
                e.preventDefault();
                if (e.target.classList.contains('login-btn')) this.handleLogin(e);
                if (e.target.classList.contains('register-btn')) this.handleRegister(e);
            }
            if (e.target.classList.contains('logout-btn')) {
                this.handleLogout();
            }
        });

        // Écouteurs pour les onglets de connexion/inscription
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });
    }

    // Basculer entre les onglets de connexion et d'inscription
    switchTab(tabName) {
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.style.display = 'none';
        });
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(tabName).style.display = 'block';
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    }

    // Afficher/masquer la modale d'authentification
    toggleAuthModal() {
        const modal = document.getElementById('authModal');
        if (modal) {
            modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
            if (modal.style.display === 'block') {
                this.switchTab('login');
            }
        }
    }

    // Fermer la modale d'authentification
    closeAuthModal() {
        const modal = document.getElementById('authModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    // Gérer la connexion
    async handleLogin(e) {
        const form = e.target.closest('form');
        const email = form.querySelector('input[type="email"]').value;
        const password = form.querySelector('input[type="password"]').value;
        const errorElement = form.querySelector('.error-message');

        try {
            // Utilisation du service d'authentification
            await authService.login(email, password);
            
            // Mise à jour de l'interface utilisateur
            this.currentUser = authService.getCurrentUser();
            this.updateUI();
            this.closeAuthModal();
            
            // Réinitialisation du formulaire
            form.reset();
            
            // Afficher un message de succès
            this.showNotification('Connexion réussie !', 'success');
            
        } catch (error) {
            console.error('Erreur de connexion:', error);
            errorElement.textContent = 'Identifiants incorrects. Veuillez réessayer.';
            errorElement.style.display = 'block';
        }
    }

    // Gérer l'inscription
    async handleRegister(e) {
        const form = e.target.closest('form');
        const formData = {
            firstName: form.querySelector('input[name="firstName"]').value,
            lastName: form.querySelector('input[name="lastName"]').value,
            email: form.querySelector('input[type="email"]').value,
            password: form.querySelector('input[type="password"]').value,
            confirmPassword: form.querySelector('input[name="confirmPassword"]').value
        };
        
        const errorElement = form.querySelector('.error-message');

        // Validation côté client
        if (formData.password !== formData.confirmPassword) {
            errorElement.textContent = 'Les mots de passe ne correspondent pas.';
            errorElement.style.display = 'block';
            return;
        }

        try {
            // Utilisation du service d'authentification
            await authService.register({
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                password: formData.password
            });
            
            // Connexion automatique après inscription
            await authService.login(formData.email, formData.password);
            
            // Mise à jour de l'interface utilisateur
            this.currentUser = authService.getCurrentUser();
            this.updateUI();
            this.closeAuthModal();
            
            // Réinitialisation du formulaire
            form.reset();
            
            // Afficher un message de succès
            this.showNotification('Inscription réussie ! Bienvenue !', 'success');
            
        } catch (error) {
            console.error('Erreur d\'inscription:', error);
            errorElement.textContent = error.message || 'Une erreur est survenue lors de l\'inscription.';
            errorElement.style.display = 'block';
        }
    }

    // Gérer la déconnexion
    handleLogout() {
        authService.logout();
        this.currentUser = null;
        this.updateUI();
        this.showNotification('Vous avez été déconnecté avec succès.', 'info');
    }

    // Mettre à jour l'interface utilisateur en fonction de l'état d'authentification
    updateUI() {
        const authButtons = document.querySelectorAll('.auth-buttons');
        const userMenu = document.querySelector('.user-menu');
        const userNameDisplay = document.querySelector('.user-name');
        
        if (this.currentUser) {
            // Utilisateur connecté
            authButtons.forEach(btn => {
                btn.style.display = 'none';
            });
            
            if (userMenu) userMenu.style.display = 'block';
            if (userNameDisplay) {
                userNameDisplay.textContent = this.currentUser.firstName || 'Mon Compte';
            }
            
            // Mettre à jour le panier et autres éléments nécessitant une authentification
            this.updateAuthenticatedElements();
        } else {
            // Utilisateur non connecté
            authButtons.forEach(btn => {
                btn.style.display = 'block';
            });
            
            if (userMenu) userMenu.style.display = 'none';
        }
    }

    // Mettre à jour les éléments nécessitant une authentification
    updateAuthenticatedElements() {
        // Mettre à jour le panier
        if (window.updateCart) {
            window.updateCart();
        }
        
        // Mettre à jour la liste de souhaits si nécessaire
        if (window.updateWishlist) {
            window.updateWishlist();
        }
    }

    // Afficher une notification
    showNotification(message, type = 'info') {
        // Créer l'élément de notification s'il n'existe pas
        let notification = document.querySelector('.notification');
        if (!notification) {
            notification = document.createElement('div');
            notification.className = 'notification';
            document.body.appendChild(notification);
        }
        
        // Définir le message et le style
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.style.display = 'block';
        
        // Masquer la notification après 5 secondes
        setTimeout(() => {
            notification.style.display = 'none';
        }, 5000);
    }
}

// Initialiser l'authentification au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    window.auth = new Auth();
    
    // Vérifier l'état d'authentification au chargement
    if (authService.isAuthenticated()) {
        authService.getProfile().catch(error => {
            console.error('Erreur lors de la récupération du profil:', error);
            authService.logout();
        });
    }
});