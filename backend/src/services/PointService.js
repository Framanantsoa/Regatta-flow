import { Point } from '../models/index.js';

export class PointService 
{
    /**
     * Fetches all points (`SELECT *`).
     *
     * @returns {Promise<Array<import('sequelize').Model>>}
     */
    async getAllPoints() {
        return Point.findAll({ order: [['point_value', 'DESC']] });
    }
}

export default new PointService;
