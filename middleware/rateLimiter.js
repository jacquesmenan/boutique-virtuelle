const rateLimit = require('express-rate-limit');
const { createClient } = require('redis');
const RedisStore = require('rate-limit-redis');
const logger = require('../utils/logger');
const config = require('../config/config');

// Configuration du client Redis (optionnel, pour production)
let redisClient;
if (config.redisUrl) {
    redisClient = createClient({ url: config.redisUrl });
    redisClient.on('error', (err) => logger.error(`Erreur Redis: ${err.message}`));
    redisClient.connect().catch(console.error);
}

// Générateur de clé pour le rate limiting
const keyGenerator = (req, res) => {
    // Utilisation de l'IP du client comme clé
    return req.ip || 'unknown-ip';
};

// Configuration du rate limiting pour l'authentification
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // limite chaque IP à 10 requêtes par fenêtre
    message: { 
        success: false, 
        message: 'Trop de tentatives, veuillez réessayer plus tard.' 
    },
    keyGenerator,
    store: redisClient ? new RedisStore({
        sendCommand: (...args) => redisClient.sendCommand(args)
    }) : undefined,
    standardHeaders: true,
    legacyHeaders: false,
    onLimitReached: (req, res, options) => {
        logger.warn(`Limite de débit atteinte pour l'IP: ${req.ip} - Méthode: ${req.method} - URL: ${req.originalUrl}`);
    }
});

// Configuration du rate limiting pour l'API publique
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limite chaque IP à 100 requêtes par fenêtre
    message: { 
        success: false, 
        message: 'Trop de requêtes, veuillez réessayer plus tard.' 
    },
    keyGenerator,
    store: redisClient ? new RedisStore({
        sendCommand: (...args) => redisClient.sendCommand(args)
    }) : undefined,
    standardHeaders: true,
    legacyHeaders: false
});

// Configuration du rate limiting pour l'inscription
const signupLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 heure
    max: 5, // limite chaque IP à 5 créations de compte par heure
    message: { 
        success: false, 
        message: 'Trop de comptes créés depuis cette adresse IP, veuillez réessayer plus tard.' 
    },
    keyGenerator,
    store: redisClient ? new RedisStore({
        sendCommand: (...args) => redisClient.sendCommand(args)
    }) : undefined,
    standardHeaders: true,
    legacyHeaders: false
});

// Configuration du rate limiting pour la réinitialisation de mot de passe
const resetPasswordLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 heure
    max: 3, // limite chaque IP à 3 demandes de réinitialisation par heure
    message: { 
        success: false, 
        message: 'Trop de demandes de réinitialisation, veuillez réessayer plus tard.' 
    },
    keyGenerator,
    store: redisClient ? new RedisStore({
        sendCommand: (...args) => redisClient.sendCommand(args)
    }) : undefined,
    standardHeaders: true,
    legacyHeaders: false
});

// Configuration du rate limiting pour l'administration
const adminLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 heure
    max: 200, // limite chaque IP à 200 requêtes par heure
    message: { 
        success: false, 
        message: 'Trop de requêtes, veuillez réessayer plus tard.' 
    },
    keyGenerator,
    store: redisClient ? new RedisStore({
        sendCommand: (...args) => redisClient.sendCommand(args)
    }) : undefined,
    standardHeaders: true,
    legacyHeaders: false
});

module.exports = {
    authLimiter,
    apiLimiter,
    signupLimiter,
    resetPasswordLimiter,
    adminLimiter
};
