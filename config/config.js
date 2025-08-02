// Chargement des variables d'environnement
require('dotenv').config();

// Configuration de l'application
const config = {
    // Paramètres du serveur
    nodeEnv: process.env.NODE_ENV || 'development',
    port: process.env.PORT || 5000,
    
    // Base de données
    mongoURI: process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce',
    
    // JWT
    jwtSecret: process.env.JWT_SECRET || 'votre_secret_jwt_par_defaut',
    jwtExpire: process.env.JWT_EXPIRE || '30d',
    jwtCookieExpire: process.env.JWT_COOKIE_EXPIRE || 30,
    
    // Email (à configurer plus tard)
    email: {
        host: process.env.EMAIL_HOST || 'smtp.mailtrap.io',
        port: process.env.EMAIL_PORT || 2525,
        secure: process.env.EMAIL_SECURE === 'true',
        user: process.env.EMAIL_USER || '',
        pass: process.env.EMAIL_PASS || '',
        from: process.env.EMAIL_FROM || 'noreply@ecommerce.com'
    },
    
    // Uploads
    maxFileSize: 1024 * 1024 * 5, // 5MB
    fileUploadPath: process.env.FILE_UPLOAD_PATH || 'public/uploads',
    
    // URL de l'application
    appUrl: process.env.APP_URL || 'http://localhost:3000',
    
    // Mode maintenance
    maintenanceMode: process.env.MAINTENANCE_MODE === 'true' || false
};

// Vérification des variables d'environnement requises
const requiredEnvVars = ['MONGODB_URI', 'JWT_SECRET'];

requiredEnvVars.forEach(envVar => {
    if (!process.env[envVar] && !['production', 'test'].includes(process.env.NODE_ENV)) {
        console.warn(`Attention: La variable d'environnement ${envVar} n'est pas définie`);
    }
});

module.exports = config;
