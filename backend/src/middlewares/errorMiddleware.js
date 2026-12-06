import { AppError, failRes } from '../utils/apiResponse.js';

/**
 * Formats Yup ValidationError into `{ fieldName: "error message" }`.
 *
 * @param {any} yupError
 * @returns {Record<string, string>}
 */
export function formatYupError(yupError) {
  if (!Array.isArray(yupError.inner) || yupError.inner.length === 0) {
    return { [yupError.path || 'body']: yupError.message };
  }

  return yupError.inner.reduce((acc, item) => {
    const field = item.path || 'body';
    if (!acc[field]) {
      acc[field] = item.message;
    }
    return acc;
  }, {});
}

/**
 * Express global error-handling middleware.
 *
 * @param {unknown} err
 * @param {import('express').Request} _req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} _next
 * @returns {import('express').Response}
 */
export function errorMiddleware(err, _req, res, _next) {
  if (err instanceof AppError) {
    const body = failRes(err.message, err.errors);
    return res.status(err.statusCode).json(body);
  }

  if (err?.name === 'ValidationError') {
    const body = failRes('Validation failed', formatYupError(err));
    return res.status(422).json(body);
  }

  console.error('[Unhandled Error]', err);

  const body = failRes('Internal server error', err.message);
  return res.status(500).json(body);
}
