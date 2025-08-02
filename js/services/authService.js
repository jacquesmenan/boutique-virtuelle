import apiConfig from '../api-config';

class AuthService {
  constructor() {
    this.token = localStorage.getItem('authToken') || null;
    this.user = JSON.parse(localStorage.getItem('user')) || null;
  }

  // Configuration des en-têtes avec le token d'authentification
  getAuthHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': this.token ? `Bearer ${this.token}` : '',
    };
  }

  // Gestion des réponses API
  async handleResponse(response) {
    const data = await response.json();
    
    if (!response.ok) {
      if (response.status === 401) {
        // Déconnexion si non autorisé
        this.logout();
        window.location.href = '/login.html';
      }
      const error = (data && data.message) || response.statusText;
      return Promise.reject(error);
    }
    
    return data;
  }

  // Connexion de l'utilisateur
  async login(email, password) {
    try {
      const response = await fetch(apiConfig.ENDPOINTS.AUTH.LOGIN, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await this.handleResponse(response);
      
      // Stockage du token et des informations utilisateur
      this.token = data.token;
      this.user = data.user;
      
      localStorage.setItem('authToken', this.token);
      localStorage.setItem('user', JSON.stringify(this.user));
      
      return this.user;
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      throw error;
    }
  }

  // Inscription d'un nouvel utilisateur
  async register(userData) {
    try {
      const response = await fetch(apiConfig.ENDPOINTS.AUTH.REGISTER, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await this.handleResponse(response);
      return data;
    } catch (error) {
      console.error('Erreur lors de l\'inscription:', error);
      throw error;
    }
  }

  // Déconnexion de l'utilisateur
  logout() {
    // Appel à l'API de déconnexion si nécessaire
    fetch(apiConfig.ENDPOINTS.AUTH.LOGOUT, {
      method: 'POST',
      headers: this.getAuthHeaders(),
    }).catch(console.error);
    
    // Nettoyage du stockage local
    this.token = null;
    this.user = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    
    // Redirection vers la page d'accueil
    window.location.href = '/';
  }

  // Vérification de l'état d'authentification
  isAuthenticated() {
    return !!this.token;
  }

  // Récupération du token
  getToken() {
    return this.token;
  }

  // Récupération des informations de l'utilisateur
  getCurrentUser() {
    return this.user;
  }

  // Rafraîchissement du token
  async refreshToken() {
    try {
      const response = await fetch(apiConfig.ENDPOINTS.AUTH.REFRESH_TOKEN, {
        method: 'POST',
        headers: this.getAuthHeaders(),
      });
      
      const data = await this.handleResponse(response);
      
      if (data.token) {
        this.token = data.token;
        localStorage.setItem('authToken', this.token);
      }
      
      return data;
    } catch (error) {
      console.error('Erreur lors du rafraîchissement du token:', error);
      this.logout();
      throw error;
    }
  }

  // Récupération du profil utilisateur
  async getProfile() {
    try {
      const response = await fetch(apiConfig.ENDPOINTS.AUTH.ME, {
        headers: this.getAuthHeaders(),
      });
      
      const data = await this.handleResponse(response);
      this.user = data.user;
      localStorage.setItem('user', JSON.stringify(this.user));
      
      return this.user;
    } catch (error) {
      console.error('Erreur lors de la récupération du profil:', error);
      throw error;
    }
  }

  // Réinitialisation du mot de passe
  async forgotPassword(email) {
    try {
      const response = await fetch(apiConfig.ENDPOINTS.AUTH.FORGOT_PASSWORD, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      return this.handleResponse(response);
    } catch (error) {
      console.error('Erreur lors de la demande de réinitialisation:', error);
      throw error;
    }
  }

  // Mise à jour du mot de passe
  async resetPassword(token, newPassword) {
    try {
      const response = await fetch(apiConfig.ENDPOINTS.AUTH.RESET_PASSWORD, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token, newPassword }),
      });
      
      return this.handleResponse(response);
    } catch (error) {
      console.error('Erreur lors de la réinitialisation du mot de passe:', error);
      throw error;
    }
  }
}

// Export d'une instance unique du service
export default new AuthService();
