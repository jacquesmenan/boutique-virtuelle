const dotenv = require('dotenv');

// Charger les variables d'environnement
dotenv.config();

// Configuration pour l'envoi d'emails
const emailConfig = {
    // Paramètres pour l'environnement de développement (Mailtrap)
    development: {
        host: process.env.MAILTRAP_HOST || 'smtp.mailtrap.io',
        port: process.env.MAILTRAP_PORT || 2525,
        secure: false, // true pour le port 465, false pour les autres ports
        auth: {
            user: process.env.MAILTRAP_USER || 'votre_user_mailtrap',
            pass: process.env.MAILTRAP_PASS || 'votre_pass_mailtrap'
        },
        from: process.env.EMAIL_FROM || 'E-commerce Pro <noreply@ecommerce-pro.fr>',
        replyTo: process.env.EMAIL_REPLY_TO || 'support@ecommerce-pro.fr'
    },
    
    // Paramètres pour l'environnement de production (SendGrid)
    production: {
        service: 'SendGrid',
        auth: {
            user: process.env.SENDGRID_USERNAME || 'apikey',
            pass: process.env.SENDGRID_API_KEY || 'votre_cle_api_sendgrid'
        },
        from: process.env.EMAIL_FROM || 'E-commerce Pro <noreply@ecommerce-pro.fr>',
        replyTo: process.env.EMAIL_REPLY_TO || 'support@ecommerce-pro.fr',
        // Paramètres spécifiques à SendGrid
        sendgridOptions: {
            // Options supplémentaires pour SendGrid si nécessaire
        }
    },
    
    // Paramètres communs
    common: {
        // Délai d'expiration du jeton de réinitialisation de mot de passe (en millisecondes)
        resetPasswordExpires: 10 * 60 * 1000, // 10 minutes
        
        // Nombre maximum de tentatives d'envoi d'email avant blocage temporaire
        maxEmailAttempts: 3,
        
        // Délai de blocage après dépassement du nombre de tentatives (en millisecondes)
        emailBlockDuration: 30 * 60 * 1000, // 30 minutes
        
        // Modèles d'emails disponibles
        templates: {
            WELCOME: 'welcome',
            PASSWORD_RESET: 'passwordReset',
            ORDER_CONFIRMATION: 'orderConfirmation',
            ACCOUNT_DELETION: 'accountDeletion'
        },
        
        // Configuration des URLs pour les liens dans les emails
        urls: {
            base: process.env.APP_URL || 'http://localhost:3000',
            resetPassword: '/reset-password',
            orderTracking: '/orders',
            contact: '/contact'
        }
    }
};

// Exporter la configuration en fonction de l'environnement
module.exports = {
    ...emailConfig[process.env.NODE_ENV || 'development'],
    ...emailConfig.common
};
