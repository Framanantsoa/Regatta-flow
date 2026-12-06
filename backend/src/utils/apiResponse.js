/**
 * @template T
 * @typedef {Object} SuccessResponse
 * @property {'success'} status
 * @property {string} message
 * @property {T} [data]
 */

/**
 * @template E
 * @typedef {Object} ErrorResponse
 * @property {'error'} status
 * @property {string} message
 * @property {E} [errors]
 */

/**
 * @template [T=unknown]
 * @param {string} message
 * @param {T} [data]
 * @returns {SuccessResponse<T>}
 */
export function successRes(message, data) {
    const body = {
        status: 'success',
        message,
    };
    if(data !== undefined) {
        body.data = data;
    }
    return body;
}

/**
 * @template [E=unknown]
 * @param {string} message
 * @param {E} [errors]
 * @returns {ErrorResponse<E>}
 */
export function failRes(message, errors) {
    const body = {
        status: 'error',
        message,
    };
    if(errors !== undefined) {
        body.errors = errors;
    }
    return body;
}

export class AppError extends Error 
{
    constructor(message, statusCode = 400, errors = undefined) {
        super(message);

        this.name = 'AppError';
        this.statusCode = statusCode;
        this.errors = errors;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
