const winston = require('winston');
const { createLogger, format, transports } = winston;
const { combine, timestamp, printf, colorize, json } = format;
const path = require('path');
const fs = require('fs');
const config = require('../config/config');

// Créer le dossier de logs s'il n'existe pas
const logDir = 'logs';
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
}

// Format personnalisé pour la console
const consoleFormat = printf(({ level, message, timestamp, ...metadata }) => {
    let msg = `${timestamp} [${level}]: ${message} `;
    
    if (Object.keys(metadata).length > 0) {
        msg += JSON.stringify(metadata, null, 2);
    }
    
    return msg;
});

// Format pour les fichiers de logs
const fileFormat = combine(
    timestamp(),
    json()
);

// Création du logger principal
const logger = createLogger({
    level: config.nodeEnv === 'development' ? 'debug' : 'info',
    format: combine(
        timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),
        format.errors({ stack: true }),
        format.splat(),
        format.json()
    ),
    defaultMeta: { service: 'ecommerce-api' },
    transports: [
        // Écrire tous les logs avec un niveau 'error' et inférieur dans 'error.log'
        new transports.File({
            filename: path.join(logDir, 'error.log'),
            level: 'error',
            format: fileFormat,
            maxsize: 5242880, // 5MB
            maxFiles: 5,
            tailable: true,
            zippedArchive: true
        }),
        // Écrire tous les logs avec un niveau 'info' et inférieur dans 'combined.log'
        new transports.File({
            filename: path.join(logDir, 'combined.log'),
            format: fileFormat,
            maxsize: 5242880, // 5MB
            maxFiles: 5,
            tailable: true,
            zippedArchive: true
        })
    ],
    exceptionHandlers: [
        new transports.File({
            filename: path.join(logDir, 'exceptions.log'),
            format: fileFormat
        })
    ],
    exitOnError: false // Ne pas sortir en cas d'exception non gérée
});

// Si on n'est pas en production, on affiche aussi les logs dans la console
if (config.nodeEnv !== 'production') {
    logger.add(new transports.Console({
        format: combine(
            colorize({ all: true }),
            timestamp({
                format: 'YYYY-MM-DD HH:mm:ss'
            }),
            consoleFormat
        )
    }));
}

// Créer un flux de stream pour morgan
logger.stream = {
    write: (message) => {
        logger.info(message.trim());
    }
};

// Fonction pour logger les requêtes HTTP
logger.httpLogger = (req, res, next) => {
    const start = Date.now();
    
    res.on('finish', () => {
        const duration = Date.now() - start;
        const { method, originalUrl, ip, user } = req;
        const { statusCode } = res;
        const contentLength = res.get('content-length') || 0;
        
        const meta = {
            method,
            url: originalUrl,
            status: statusCode,
            duration: `${duration}ms`,
            contentLength: `${contentLength} bytes`,
            ip,
            userId: user?._id || 'anonymous'
        };
        
        if (statusCode >= 500) {
            logger.error(`${method} ${originalUrl}`, meta);
        } else if (statusCode >= 400) {
            logger.warn(`${method} ${originalUrl}`, meta);
        } else {
            logger.http(`${method} ${originalUrl}`, meta);
        }
    });
    
    next();
};

// Fonction pour logger les erreurs non gérées
process.on('unhandledRejection', (reason, promise) => {
    logger.error('Unhandled Rejection at:', { promise, reason });
    // Optionnel : envoyer une notification ou redémarrer le processus
});

process.on('uncaughtException', (error) => {
    logger.error('Uncaught Exception thrown:', { error });
    // Optionnel : redémarrer le processus après avoir logué l'erreur
    // process.exit(1);
});

module.exports = logger;
