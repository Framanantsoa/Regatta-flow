import { Op } from 'sequelize';
import { Season, Stage } from '../models/index.js';
import { AppError } from '../utils/apiResponse.js';

const ALLOWED_STATUSES = new Set(['UPCOMING', 'ACTIVE', 'COMPLETED', 'ARCHIVED']);
const ALLOWED_SORT_FIELDS = new Set([
    'season_id',
    'season_name',
    'season_year',
    'start_date',
    'end_date',
    'status',
    'created_at',
]);

export class SeasonService 
{
  /**
   * Fetches paginated & filtered seasons.
   *
   * @param {Object} [options]
   * @param {number} [options.page=1]
   * @param {number} [options.limit=10]
   * @param {number} [options.season_year]
   * @param {'UPCOMING'|'ACTIVE'|'COMPLETED'|'ARCHIVED'} [options.status]
   * @param {string} [options.search]
   * @param {string} [options.sortBy='start_date']
   * @param {'ASC'|'DESC'} [options.sortOrder='DESC']
   * @param {boolean} [options.includeStages=false]
   * @returns {Promise<{ rows: Array<import('sequelize').Model>, count: number, page: number, limit: number, totalPages: number }>}
   */
    async findAll(options = {}) {
        const page = Math.max(1, Number.parseInt(options.page ?? 1, 10) || 1);
        const limit = Math.min(50, 
         Math.max(1, Number.parseInt(options.limit ?? 10, 10) || 10));
        const offset = (page - 1) * limit;

        const where = {};

        if (options.season_year !== undefined && options.season_year !== null && options.season_year !== '') {
            where.season_year = Number.parseInt(options.season_year, 10);
        }

        if (options.status && ALLOWED_STATUSES.has(options.status)) {
            where.status = options.status;
        }

        if (options.search && options.search.trim() !== '') {
            where.season_name = {
                [Op.like]: `%${options.search.trim()}%`,
            };
        }

        const sortBy = ALLOWED_SORT_FIELDS.has(options.sortBy)
         ? options.sortBy : 'start_date';
        const sortOrder = String(options.sortOrder).toUpperCase() === 'ASC'
         ? 'ASC' : 'DESC';

        const include = options.includeStages ? [
            {
                model: Stage,
                as: 'stages',
            },
        ] : [];

        const { count, rows } = await Season.findAndCountAll({
            where,
            include,
            order: [[sortBy, sortOrder]],
            limit,
            offset,
            distinct: true,
        });

        return {
            rows,
            count,
            page,
            limit,
            totalPages: Math.ceil(count / limit) || 1,
        };
    }

  /**
   * Fetches a single season by primary key.
   *
   * @param {number} seasonId
   * @param {{ includeStages?: boolean }} [options]
   * @returns {Promise<import('sequelize').Model|null>}
   */
    async findById(seasonId, options = {}) {
        const include = options.includeStages
        ? [{ model: Stage, as: 'stages' }] : [];
        
        const season = await Season.findByPk(seasonId, { include });
        if (!season) {
            throw new AppError('Season ID not found', 404);
        }

        return season;
    }
}

export default new SeasonService();
