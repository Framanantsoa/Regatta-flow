import pointService from '../services/PointService.js';
import { ApiController } from './ApiController.js';

export class PointController extends ApiController
{
    /**
     * GET /api/points
     *
     * @param {import('express').Request} _req
     * @param {import('express').Response} res
     */
    async index(_req, res) {
        const points = await pointService.getAllPoints();
        return this.ok(res, points, 'All points retrieved successfully');
    }
}

export default new PointController();
