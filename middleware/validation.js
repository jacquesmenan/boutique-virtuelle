const Joi = require('joi');
const { ErrorResponse } = require('../utils/errorResponse');

/**
 * Middleware de validation des données avec Joi
 * @param {Object} schema - Schéma Joi pour la validation
 * @param {string} [property='body'] - Propriété de la requête à valider (body, params, query)
 * @returns {Function} Middleware Express
 */
const validate = (schema, property = 'body') => {
    return (req, res, next) => {
        const { error } = schema.validate(req[property], {
            abortEarly: false,
            allowUnknown: true,
            stripUnknown: { objects: true }
        });

        if (error) {
            const errors = error.details.map(err => ({
                field: err.path.join('.'),
                message: err.message.replace(/['"]/g, '')
            }));

            return next(new ErrorResponse('Erreur de validation', 422, { errors }));
        }

        next();
    };
};

// Schémas de validation réutilisables
const validationSchemas = {
    // Schéma pour l'authentification
    auth: {
        register: Joi.object({
            name: Joi.string().min(2).max(50).required(),
            email: Joi.string().email().required(),
            password: Joi.string().min(6).required(),
            role: Joi.string().valid('user', 'admin').default('user')
        }),
        
        login: Joi.object({
            email: Joi.string().email().required(),
            password: Joi.string().required()
        }),
        
        forgotPassword: Joi.object({
            email: Joi.string().email().required()
        }),
        
        resetPassword: Joi.object({
            password: Joi.string().min(6).required()
        })
    },
    
    // Schéma pour les produits
    product: {
        create: Joi.object({
            name: Joi.string().min(2).max(100).required(),
            description: Joi.string().min(10).required(),
            price: Joi.number().min(0).precision(2).required(),
            category: Joi.string().required(),
            stock: Joi.number().integer().min(0).default(0),
            isFeatured: Joi.boolean().default(false),
            images: Joi.array().items(Joi.string().uri())
        }),
        
        update: Joi.object({
            name: Joi.string().min(2).max(100),
            description: Joi.string().min(10),
            price: Joi.number().min(0).precision(2),
            category: Joi.string(),
            stock: Joi.number().integer().min(0),
            isFeatured: Joi.boolean(),
            images: Joi.array().items(Joi.string().uri())
        }).min(1), // Au moins un champ doit être fourni pour la mise à jour
        
        review: Joi.object({
            rating: Joi.number().min(1).max(5).required(),
            comment: Joi.string().min(10).required()
        })
    },
    
    // Schéma pour les utilisateurs
    user: {
        updateProfile: Joi.object({
            name: Joi.string().min(2).max(50),
            email: Joi.string().email()
        }).min(1),
        
        updatePassword: Joi.object({
            currentPassword: Joi.string().required(),
            newPassword: Joi.string().min(6).required()
        })
    },
    
    // Schéma pour la pagination
    query: {
        pagination: Joi.object({
            page: Joi.number().integer().min(1).default(1),
            limit: Joi.number().integer().min(1).max(100).default(10),
            sort: Joi.string(),
            fields: Joi.string(),
            keyword: Joi.string()
        })
    }
};

module.exports = {
    validate,
    schemas: validationSchemas
};
