const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ErrorResponse = require('../utils/errorResponse');
const config = require('../config/config');

/**
 * Middleware pour protéger les routes et vérifier le token JWT
 */
exports.protect = async (req, res, next) => {
    let token;

    // Vérifier le token dans les headers ou les cookies
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        // Format: Bearer token12345
        token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies.token) {
        token = req.cookies.token;
    }

    // Vérifier si le token existe
    if (!token) {
        return next(new ErrorResponse('Non autorisé à accéder à cette route', 401));
    }

    try {
        // Vérifier le token
        const decoded = jwt.verify(token, config.jwtSecret);
        
        // Récupérer l'utilisateur depuis la base de données
        req.user = await User.findById(decoded.id);
        
        if (!req.user) {
            return next(new ErrorResponse('Aucun utilisateur trouvé avec cet ID', 404));
        }
        
        next();
    } catch (err) {
        return next(new ErrorResponse('Non autorisé à accéder à cette route', 401));
    }
};

/**
 * Middleware pour autoriser des rôles spécifiques
 * @param {...String} roles - Rôles autorisés
 */
exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return next(
                new ErrorResponse(
                    `Le rôle ${req.user.role} n'est pas autorisé à accéder à cette route`,
                    403
                )
            );
        }
        next();
    };
};

/**
 * Middleware pour vérifier la propriété d'une ressource
 * @param {String} model - Nom du modèle (pour les messages d'erreur)
 * @param {String} paramName - Nom du paramètre dans la requête (par défaut: 'id')
 * @param {String} userField - Champ dans le modèle qui référence l'utilisateur (par défaut: 'user')
 */
exports.checkOwnership = (model, paramName = 'id', userField = 'user') => {
    return async (req, res, next) => {
        try {
            const Model = require(`../models/${model}`);
            const resource = await Model.findById(req.params[paramName]);

            if (!resource) {
                return next(
                    new ErrorResponse(`Ressource non trouvée avec l'ID ${req.params[paramName]}`, 404)
                );
            }

            // Vérifier si l'utilisateur est le propriétaire ou un admin
            if (resource[userField].toString() !== req.user.id && req.user.role !== 'admin') {
                return next(
                    new ErrorResponse('Non autorisé à modifier cette ressource', 403)
                );
            }

            // Ajouter la ressource à la requête pour une utilisation ultérieure
            req.resource = resource;
            next();
        } catch (err) {
            next(err);
        }
    };
};

/**
 * Middleware pour vérifier si l'utilisateur est connecté (pour les vues)
 */
exports.isLoggedIn = async (req, res, next) => {
    // Vérifier le token dans les cookies
    if (req.cookies.token) {
        try {
            // Vérifier le token
            const decoded = jwt.verify(req.cookies.token, config.jwtSecret);
            
            // Récupérer l'utilisateur depuis la base de données
            req.user = await User.findById(decoded.id);
            
            if (!req.user) {
                return next();
            }
            
            // L'utilisateur est connecté
            res.locals.user = req.user;
            return next();
        } catch (err) {
            return next();
        }
    }
    next();
};

/**
 * Middleware pour vérifier si l'utilisateur est un administrateur (pour les vues)
 */
exports.isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        res.locals.isAdmin = true;
    } else {
        res.locals.isAdmin = false;
    }
    next();
};

/**
 * Middleware pour rediriger les utilisateurs connectés
 * (utile pour les pages de connexion/d'inscription)
 */
exports.redirectIfLoggedIn = (req, res, next) => {
    if (req.cookies.token) {
        return res.redirect('/dashboard');
    }
    next();
};
