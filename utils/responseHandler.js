/**
 * Envoie une réponse JSON standardisée
 * @param {Object} res - Objet réponse Express
 * @param {number} statusCode - Code de statut HTTP
 * @param {boolean} success - Indique si la requête a réussi
 * @param {string} message - Message descriptif
 * @param {Object} [data] - Données à envoyer dans la réponse
 * @param {Object} [pagination] - Informations de pagination (si applicable)
 * @returns {Object} Réponse JSON
 */
const sendResponse = (
    res,
    statusCode,
    success,
    message,
    data = null,
    pagination = null
) => {
    const response = {
        success,
        message
    };

    if (data) {
        response.data = data;
    }

    if (pagination) {
        response.pagination = pagination;
    }

    return res.status(statusCode).json(response);
};

/**
 * Envoie une réponse de succès (200)
 * @param {Object} res - Objet réponse Express
 * @param {string} message - Message de succès
 * @param {Object} [data] - Données à envoyer
 * @returns {Object} Réponse JSON
 */
const successResponse = (res, message, data = null) => {
    return sendResponse(res, 200, true, message, data);
};

/**
 * Envoie une réponse de création réussie (201)
 * @param {Object} res - Objet réponse Express
 * @param {string} message - Message de succès
 * @param {Object} data - Données créées
 * @returns {Object} Réponse JSON
 */
const createdResponse = (res, message, data) => {
    return sendResponse(res, 201, true, message, data);
};

/**
 * Envoie une réponse de succès sans contenu (204)
 * @param {Object} res - Objet réponse Express
 * @returns {Object} Réponse vide
 */
const noContentResponse = (res) => {
    return res.status(204).end();
};

/**
 * Envoie une réponse paginée
 * @param {Object} res - Objet réponse Express
 * @param {string} message - Message de succès
 * @param {Object} result - Résultats paginés { data, total, page, limit }
 * @returns {Object} Réponse JSON paginée
 */
const paginatedResponse = (res, message, result) => {
    const { data, total, page, limit } = result;
    const pages = Math.ceil(total / limit);
    const next = page < pages ? page + 1 : null;
    const prev = page > 1 ? page - 1 : null;

    return sendResponse(
        res,
        200,
        true,
        message,
        data,
        {
            total,
            count: data.length,
            perPage: limit,
            currentPage: page,
            totalPages: pages,
            next: next ? `?page=${next}&limit=${limit}` : null,
            prev: prev ? `?page=${prev}&limit=${limit}` : null
        }
    );
};

module.exports = {
    sendResponse,
    successResponse,
    createdResponse,
    noContentResponse,
    paginatedResponse
};
