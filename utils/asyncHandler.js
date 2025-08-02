/**
 * Gestionnaire asynchrone pour les routes Express
 * Enveloppe une fonction asynchrone pour capturer les erreurs et les passer à next()
 * @param {Function} fn - Fonction asynchrone à exécuter
 * @returns {Function} Une fonction middleware Express
 */
const asyncHandler = (fn) => (req, res, next) => {
    // Enveloppe la fonction asynchrone dans une promesse
    // pour s'assurer que toutes les erreurs sont capturées
    Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
