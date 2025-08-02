const ErrorResponse = require('../utils/errorResponse');

const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;

    // Log pour le développement
    console.error(err.stack.red);

    // Erreur Mongoose : Mauvais ObjectId
    if (err.name === 'CastError') {
        const message = `Ressource non trouvée avec l'ID ${err.value}`;
        error = new ErrorResponse(message, 404);
    }

    // Erreur Mongoose : Duplication de clé
    if (err.code === 11000) {
        const message = 'Une ressource avec cette valeur existe déjà';
        error = new ErrorResponse(message, 400);
    }

    // Erreur Mongoose : Validation
    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map(val => val.message);
        error = new ErrorResponse(message, 400);
    }

    // Réponse au client
    res.status(error.statusCode || 500).json({
        success: false,
        error: error.message || 'Erreur serveur'
    });
};

const notFound = (req, res, next) => {
    const error = new Error(`Non trouvé - ${req.originalUrl}`);
    res.status(404);
    next(error);
};

module.exports = { errorHandler, notFound };
