import { successRes, failRes } from '../utils/apiResponse.js';

export class ApiController 
{
  constructor() {
    const proto = Object.getPrototypeOf(this);
    for (const key of Object.getOwnPropertyNames(proto)) {
      if (key === 'constructor' || typeof this[key] !== 'function') continue;

      const original = this[key].bind(this);
      this[key] = (req, res, next) => {
        Promise.resolve(original(req, res, next)).catch(next);
      };
    }
  }

  async parse(schema, input, { stripUnknown = false } = {}) {
    return schema.validate(input, {
      abortEarly: false,
      stripUnknown,
    });
  }

  ok(res, data, message = 'OK', statusCode = 200) {
    return res.status(statusCode).json(successRes(message, data));
  }

  created(res, data, message = 'Created') {
    return this.ok(res, data, message, 201);
  }

  fail(res, message, statusCode = 400, errors) {
    return res.status(statusCode).json(failRes(message, errors));
  }
}
