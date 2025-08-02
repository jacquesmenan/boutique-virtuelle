class ErrorResponse extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;

        // Permet d'utiliser Error.captureStackTrace() dans Node.js
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = ErrorResponse;
