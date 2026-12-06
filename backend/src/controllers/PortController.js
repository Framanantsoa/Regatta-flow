import portService from '../services/PortService.js';
import { ApiController } from './ApiController.js';

export class PortController extends ApiController
{
    /**
     * GET /api/ports
     * Returns all ports.
     *
     * @param {import('express').Request} _req
     * @param {import('express').Response} res
     */
    async index(_req, res) {
        const ports = await portService.getAllPorts();
        return this.ok(res, ports, 'All ports retrieved successfully');
    }

    /**
     * GET /api/ports/distance?from=1&to=2
     * Returns `{ portA, portB, distance }` for two given ports.
     *
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     */
    async distance(req, res) {
        const rawFrom = req.query.from ?? req.query.portAId;
        const rawTo = req.query.to ?? req.query.portBId;

        const distance = await portService.getDistanceBetweenPorts(rawFrom, rawTo);
        return this.ok(res, distance, 'Distance between A & B retrieved successfully');
    }
}

export default new PortController();
