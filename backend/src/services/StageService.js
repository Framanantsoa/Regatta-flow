import { Op } from 'sequelize';
import { addMinutes, format } from 'date-fns';
import { Stage, VStage, Season, Port } from '../models/index.js';
import { AppError } from '../utils/apiResponse.js';
import { formatShortEnGB } from '../utils/dateFormatter.js';

const STAGE_LIMITS = {
  HEAT: 2,
  SEMIFINAL: 1,
  FINAL: 1,
};

const LOCKED_SEASON_STATUSES = new Set(['COMPLETED', 'ARCHIVED']);

function offsetToMinutes(offsetStr = '+03:00') {
  const match = /^([+-])(\d{2}):(\d{2})$/.exec(String(offsetStr).trim());
  if (!match) return 180;

  const sign = match[1] === '-' ? -1 : 1;
  const hours = Number(match[2]);
  const minutes = Number(match[3]);
  return sign * (hours * 60 + minutes);
}

function toDateOnlyInOffset(date, offsetStr = '+03:00') {
  const offsetMinutes = offsetToMinutes(offsetStr);
  const shifted = addMinutes(new Date(date), offsetMinutes);
  const year = shifted.getUTCFullYear();
  const month = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const day = String(shifted.getUTCDate()).padStart(2, '0');
  return format(new Date(`${year}-${month}-${day}T00:00:00Z`), 'yyyy-MM-dd');
}

function assertScheduledWithinSeason(scheduledAt, timezoneOffset, season) {
  if (!scheduledAt || !season?.start_date || !season?.end_date) return;

  const scheduledDateStr = toDateOnlyInOffset(scheduledAt, timezoneOffset);
  const { start_date: startDate, end_date: endDate } = season;

  if (scheduledDateStr < startDate || scheduledDateStr > endDate) {
    const formatedStart = formatShortEnGB(startDate);
    const formatedEnd = formatShortEnGB(endDate);

    const windowLabel = `between ${formatedStart} and ${formatedEnd}`;
    const message = `Stage schedule must be ${windowLabel}`;

    throw new AppError(message, 422, {
      scheduled_at: `Must be ${windowLabel}`,
    });
  }
}

export class StageService {
  async findAll(filters = {}) {
    const where = {
      deleted_at: null,
    };

    if (filters.season_id) {
      where.season_id = filters.season_id;
    }

    if (filters.stage_type) {
      where.stage_type = filters.stage_type;
    }

    if (filters.starting_port) {
      where.starting_port_id = filters.starting_port;
    }

    if (filters.finishing_port) {
      where.finishing_port_id = filters.finishing_port;
    }

    if (filters.search) {
      where.stage_name = {
        [Op.like]: `%${filters.search}%`,
      };
    }

    return VStage.findAll({
      where,
      order: [
        ['scheduled_at', 'ASC'],
        ['stage_id', 'ASC'],
      ],
    });
  }

  async findById(stageId) {
    return VStage.findOne({
      where: {
        stage_id: stageId,
        deleted_at: null,
      },
    });
  }

  async assertSeasonIsEditable(seasonId) {
    const season = await Season.findByPk(seasonId);
    if (!season) {
      throw new AppError(`Season #${seasonId} not found`, 404);
    }

    if (LOCKED_SEASON_STATUSES.has(season.status)) {
      throw new AppError(
        `Cannot modify stages for a ${season.status.toLowerCase()} season`,
        409
      );
    }

    return season;
  }

  async assertStageTypeLimit(seasonId, stageType, excludeStageId = null) {
    const maxAllowed = STAGE_LIMITS[stageType];
    if (!maxAllowed) return;

    const where = {
      season_id: seasonId,
      stage_type: stageType,
    };

    if (excludeStageId !== null) {
      where.stage_id = { [Op.ne]: excludeStageId };
    }

    const currentCount = await Stage.count({ where });
    if (currentCount >= maxAllowed) {
      throw new AppError(
        `A season cannot have more than ${maxAllowed} ${stageType.toLowerCase()} stage${maxAllowed > 1 ? 's' : ''}`,
        409
      );
    }
  }

  async assertPortsExist({ starting_port, finishing_port }) {
    if (starting_port !== undefined) {
      const startPort = await Port.findByPk(starting_port);
      if (!startPort) {
        throw new AppError(`Starting port #${starting_port} not found`, 404);
      }
    }

    if (finishing_port !== undefined) {
      const finishPort = await Port.findByPk(finishing_port);
      if (!finishPort) {
        throw new AppError(`Finishing port #${finishing_port} not found`, 404);
      }
    }
  }

  async create(data) {
    const season = await this.assertSeasonIsEditable(data.season_id);
    assertScheduledWithinSeason(data.scheduled_at, data.timezone_offset, season);
    await this.assertPortsExist(data);
    await this.assertStageTypeLimit(data.season_id, data.stage_type);

    const created = await Stage.create({
      stage_name: data.stage_name,
      scheduled_at: data.scheduled_at,
      timezone_offset: data.timezone_offset,
      stage_type: data.stage_type,
      starting_port: data.starting_port,
      finishing_port: data.finishing_port,
      season_id: data.season_id,
    });

    return this.findById(created.stage_id);
  }

  async update(stageId, data) {
    const stage = await Stage.findByPk(stageId);
    if (!stage) {
      return null;
    }

    const targetSeasonId = data.season_id ?? stage.season_id;
    const targetStageType = data.stage_type ?? stage.stage_type;
    const nextStartingPort = data.starting_port ?? stage.starting_port;
    const nextFinishingPort = data.finishing_port ?? stage.finishing_port;
    const nextScheduledAt = data.scheduled_at ?? stage.scheduled_at;
    const nextTimezoneOffset = data.timezone_offset ?? stage.timezone_offset;

    if (nextStartingPort === nextFinishingPort) {
      throw new AppError('Departure and arrival ports must be different', 400);
    }

    const currentSeason = await this.assertSeasonIsEditable(stage.season_id);
    const targetSeason =
      targetSeasonId !== stage.season_id
        ? await this.assertSeasonIsEditable(targetSeasonId)
        : currentSeason;

    assertScheduledWithinSeason(nextScheduledAt, nextTimezoneOffset, targetSeason);

    await this.assertPortsExist({
      starting_port: data.starting_port,
      finishing_port: data.finishing_port,
    });

    await this.assertStageTypeLimit(targetSeasonId, targetStageType, stage.stage_id);

    const updatableFields = [
      'stage_name',
      'scheduled_at',
      'timezone_offset',
      'stage_type',
      'starting_port',
      'finishing_port',
      'season_id',
    ];

    for (const field of updatableFields) {
      if (data[field] !== undefined) {
        stage[field] = data[field];
      }
    }

    await stage.save();
    return this.findById(stage.stage_id);
  }

  async softDelete(stageId) {
    const deletedCount = await Stage.destroy({
      where: { stage_id: stageId },
    });

    return deletedCount > 0;
  }
}

export default new StageService();
