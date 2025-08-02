const express = require('express');
const colors = require('colors');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');
const rateLimit = require('express-rate-limit');
const path = require('path');
const cookieParser = require('cookie-parser');
const compression = require('compression');
const morgan = require('morgan');

// Import des utilitaires et configurations
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');
const { authLimiter, apiLimiter } = require('./middleware/rateLimiter');
const logger = require('./utils/logger');
const config = require('./config/config');

// Connexion à la base de données
connectDB();

// Initialisation de l'application Express
const app = express();

// Middleware de sécurité HTTP
app.use(helmet());

// Middleware pour parser le corps des requêtes
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// Nettoyage des données contre l'injection NoSQL
app.use(mongoSanitize());

// Nettoyage contre les attaques XSS
app.use(xss());

// Protection contre les attaques de pollution des paramètres HTTP
app.use(
    hpp({
        whitelist: [
            'price',
            'ratingsAverage',
            'ratingsQuantity',
            'category',
            'stock',
            'isFeatured'
        ]
    })
);

// Compression des réponses
app.use(compression());

// Configuration CORS
const corsOptions = {
    origin: config.nodeEnv === 'production' 
        ? config.appUrl 
        : ['http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true,
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Journalisation des requêtes HTTP
if (config.nodeEnv === 'development') {
    app.use(morgan('dev'));
}
app.use(logger.httpLogger);

// Limitation du taux de requêtes pour les routes d'API
app.use('/api/auth', authLimiter);
app.use('/api', apiLimiter);

// Routes API
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));

// Gestion des routes du frontend en production
if (config.nodeEnv === 'production') {
    // Définir le dossier static
    app.use(express.static(path.join(__dirname, 'public')));

    // Toutes les routes qui ne correspondent pas à nos routes API renverront index.html
    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'public', 'index.html'));
    });
}

// Gestion des 404
app.all('*', (req, res, next) => {
    logger.warn(`Route non trouvée: ${req.originalUrl}`);
    next(new ErrorResponse(`Impossible de trouver ${req.originalUrl} sur ce serveur!`, 404));
});

// Gestion des erreurs (doit être après les routes)
app.use(errorHandler);

// Gestion des erreurs non gérées
process.on('unhandledRejection', (err) => {
    logger.error(`ERREUR NON GÉRÉE: ${err.name} | ${err.message}`);
    logger.error(err.stack);
    
    // Fermer le serveur
    server.close(() => {
        logger.error('Le serveur s\'arrête en raison d\'une erreur non gérée');
        process.exit(1);
    });
});

process.on('uncaughtException', (err) => {
    logger.error(`EXCEPTION NON ATTRAPÉE: ${err.name} | ${err.message}`);
    logger.error(err.stack);
    
    // Fermer le serveur
    server.close(() => {
        logger.error('Le serveur s\'arrête en raison d\'une exception non attrapée');
        process.exit(1);
    });
});

// Démarrer le serveur
const PORT = config.port || 5000;
const server = app.listen(
    PORT,
    () => {
        logger.info(`Serveur en cours d'exécution en mode ${config.nodeEnv} sur le port ${PORT}`.yellow.bold);
        
        // Vérifier les variables d'environnement requises
        const requiredVars = ['MONGODB_URI', 'JWT_SECRET', 'JWT_EXPIRE'];
        const missingVars = requiredVars.filter(varName => !process.env[varName]);
        
        if (missingVars.length > 0) {
            logger.warn(`ATTENTION: Variables d'environnement manquantes: ${missingVars.join(', ')}`);
        }
    }
);

// Gestion des signaux de terminaison
process.on('SIGTERM', () => {
    logger.info('SIGTERM reçu. Arrêt gracieux du serveur');
    server.close(() => {
        logger.info('Process terminé');
    });
});
