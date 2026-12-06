import { ApiController } from './ApiController.js';
import { HealthService } from '../services/HealthService.js';

const healthService = new HealthService();

export class HealthController extends ApiController 
{
    /**
     * @param {import('express').Request} _req
     * @param {import('express').Response} res
     */
    async check(_req, res) {
        const health = await healthService.getHealth();
        return this.ok(res, health, 'Service is healthy');
    }
}

export default new HealthController();
