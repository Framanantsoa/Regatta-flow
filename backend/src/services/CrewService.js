import { Op } from 'sequelize';
import {
  db,
  Season,
  SeasonClub,
  Skipper,
  Club,
  ClubMember,
  Sponsor,
  Category,
  Ship,
  ShipSponsor,
} from '../models/index.js';
import { AppError } from '../utils/apiResponse.js';
import 'dotenv/config';

const MAX_CLUBS_PER_SEASON = 16;
const LOCKED_SEASON_STATUSES = new Set(['COMPLETED', 'ARCHIVED']);

const parsedLimit = Number(process.env.AUTOCOMPLETE_MAX_RESULTS);
const MAX_AUTOCOMPLETE_RESULTS = Number.isInteger(parsedLimit) && parsedLimit > 0
 ? parsedLimit : 10;

/**
 * @typedef {object} AutocompleteOption
 * @property {number} id
 * @property {string} name
 *
 * @typedef {object} CrewInfoResult
 * @property {number} club_id
 * @property {number} ship_id
 * @property {number} season_id
 * @property {string} skipper
 * @property {string} gender
 * @property {string} club
 * @property {string} ship
 * @property {number} membersCount
 * @property {number} sponsorsCount
 * @property {string} season
 *
 * @typedef {object} CrewInfoDetails
 * @property {number} club_id
 * @property {number} ship_id
 * @property {number} season_id
 * @property {string} skipper
 * @property {string} gender
 * @property {string} birthday
 * @property {string} club
 * @property {string} ship
 * @property {string} shipCategory
 * @property {number} shipSize
 * @property {Array<object>} members
 * @property {Array<object>} sponsors
 * @property {string} season
 */

function escapeLikePattern(value) {
  return String(value ?? '')
    .trim()
    .replace(/[\\%_]/g, '\\$&');
}

export class CrewService 
{
  // ---------------------------------------------------------------------------
  // Autocomplete lookup helpers -> { id, name } | null
  // ---------------------------------------------------------------------------
   
  /**
   * @param {string} clubName
   * @returns {Promise<Array<AutocompleteOption>>}
   */
  async findClubByName(clubName) {
    const escaped = escapeLikePattern(clubName);
    if (!escaped) return [];

    const rows = await Club.findAll({
      where: {
        club_name: { [Op.like]: `%${escaped}%` },
      },
      attributes: ['club_id', 'club_name'],
      order: [['club_name', 'ASC']],
      limit: MAX_AUTOCOMPLETE_RESULTS,
    });

    return rows.map((row) => ({ id: row.club_id, name: row.club_name }));
  }

  /**
   * @param {string} shipName
   * @returns {Promise<Array<AutocompleteOption>>}
   */
  async findShipByName(shipName) {
    const escaped = escapeLikePattern(shipName);
    if (!escaped) return [];

    const rows = await Ship.findAll({
      where: {
        ship_name: { [Op.like]: `%${escaped}%` },
      },
      attributes: ['ship_id', 'ship_name'],
      order: [['ship_name', 'ASC']],
      limit: MAX_AUTOCOMPLETE_RESULTS,
    });

    return rows.map((row) => ({ id: row.ship_id, name: row.ship_name }));
  }

  /**
   * @param {string} skipperName
   * @returns {Promise<Array<AutocompleteOption>>}
   */
  async findSkipperByName(skipperName) {
    const escaped = escapeLikePattern(skipperName);
    if (!escaped) return [];

    const rows = await Skipper.findAll({
      where: {
        skipper_name: { [Op.like]: `%${escaped}%` },
      },
      attributes: ['skipper_id', 'skipper_name'],
      order: [['skipper_name', 'ASC']],
      limit: MAX_AUTOCOMPLETE_RESULTS,
    });

    return rows.map((row) => ({ id: row.skipper_id, name: row.skipper_name }));
  }

  /**
   * @param {string} sponsorName
   * @returns {Promise<Array<AutocompleteOption>>}
   */
  async findSponsorByName(sponsorName) {
    const escaped = escapeLikePattern(sponsorName);
    if (!escaped) return [];

    const rows = await Sponsor.findAll({
      where: {
        sponsor_name: { [Op.like]: `%${escaped}%` },
      },
      attributes: ['sponsor_id', 'sponsor_name'],
      order: [['sponsor_name', 'ASC']],
      limit: MAX_AUTOCOMPLETE_RESULTS,
    });

    return rows.map((row) => ({ id: row.sponsor_id, name: row.sponsor_name }));
  }

  // ---------------------------------------------------------------------------
  // Read queries
  // ---------------------------------------------------------------------------

  /**
   * Fetches all crews (paginated & filtered by season_id and search across skipper, club, or ship).
   *
   * @param {object} [filters]
   * @param {number} [filters.season_id]
   * @param {string} [filters.search]
   * @param {number} [filters.page=1]
   * @param {number} [filters.limit=10]
   * @returns {Promise<{ rows: Array<CrewInfoResult>, count: number, page: number, limit: number }>}
   */
  async findCrewsWith(filters = {}) {
    const page = Math.max(1, Number(filters.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(filters.limit) || 10));
    const offset = (page - 1) * limit;
    const searchTerm = String(filters.search ?? '').trim();

    const shipWhere = {};
    if (searchTerm) {
      shipWhere.ship_name = { [Op.like]: `%${searchTerm}%` };
    }

    const clubWhere = {};
    const skipperWhere = {};
    if (searchTerm) {
      clubWhere[Op.or] = [
        { club_name: { [Op.like]: `%${searchTerm}%` } },
        { '$skipper.skipper_name$': { [Op.like]: `%${searchTerm}%` } },
        { '$ships.ship_name$': { [Op.like]: `%${searchTerm}%` } },
      ];
    }

    const seasonWhere = {};
    if (filters.season_id) {
      seasonWhere.season_id = Number(filters.season_id);
    }

    const { rows: seasonClubRows, count } = await SeasonClub.findAndCountAll({
      where: seasonWhere,
      include: [
        {
          model: Season,
          as: 'season',
          attributes: ['season_id', 'season_name', 'season_year', 'status'],
          required: true,
        },
        {
          model: Club,
          as: 'club',
          required: true,
          where: searchTerm ? clubWhere : undefined,
          include: [
            {
              model: Skipper,
              as: 'skipper',
              required: false,
              where: searchTerm ? undefined : skipperWhere,
            },
            {
              model: ClubMember,
              as: 'members',
              required: false,
            },
            {
              model: Ship,
              as: 'ships',
              required: false,
              where: searchTerm ? undefined : shipWhere,
              include: [
                {
                  model: ShipSponsor,
                  as: 'shipSponsors',
                  required: false,
                  where: filters.season_id
                    ? { season_id: Number(filters.season_id) }
                    : undefined,
                },
              ],
            },
          ],
        },
      ],
      distinct: true,
      limit,
      offset,
      order: [['season_club_id', 'DESC']],
    });

    const rows = seasonClubRows.flatMap((sc) => {
      const club = sc.club;
      const skipper = club?.skipper;
      const membersCount = club?.members?.length ?? 0;
      const ships = club?.ships?.length ? club.ships : [null];

      return ships.map((ship) => {
        const sponsorsCount = ship?.shipSponsors?.length ?? 0;
        return {
          club_id: club.club_id,
          ship_id: ship?.ship_id ?? null,
          season_id: sc.season.season_id,
          skipper: skipper?.skipper_name ?? '',
          gender: skipper?.gender ?? '',
          club: club.club_name,
          ship: ship?.ship_name ?? '',
          membersCount,
          sponsorsCount,
          season: sc.season.season_name,
        };
      });
    });

    return { rows, count, page, limit };
  }

  /**
   * Fetches one crew and all of its details (optionally scoped by season_id).
   *
   * @param {number} clubId
   * @param {number} [seasonId]
   * @returns {Promise<CrewInfoDetails | null>}
   */
  async findCrew(clubId, seasonId = null) {
    const club = await Club.findByPk(clubId, {
      include: [
        { model: Skipper, as: 'skipper' },
        { model: ClubMember, as: 'members' },
        {
          model: SeasonClub,
          as: 'clubSeasons',
          where: seasonId ? { season_id: Number(seasonId) } : undefined,
          required: Boolean(seasonId),
          include: [{ model: Season, as: 'season' }],
        },
        {
          model: Ship,
          as: 'ships',
          include: [
            { model: Category, as: 'category' },
            {
              model: ShipSponsor,
              as: 'shipSponsors',
              where: seasonId ? { season_id: Number(seasonId) } : undefined,
              required: false,
              include: [{ model: Sponsor, as: 'sponsor' }],
            },
          ],
        },
      ],
    });

    if (!club) return null;

    const primaryShip = club.ships?.[0] ?? null;
    const activeSeasonLink = club.clubSeasons?.[0] ?? null;
    const season = activeSeasonLink?.season ?? null;

    const sponsors = (primaryShip?.shipSponsors ?? []).map((ss) => ({
      ship_sponsor_id: ss.ship_sponsor_id,
      sponsor_id: ss.sponsor_id,
      sponsor_name: ss.sponsor?.sponsor_name ?? '',
      gender: ss.sponsor?.gender ?? null,
      spent_money: ss.spent_money ?? null,
      season_id: ss.season_id ?? season?.season_id ?? null,
    }));

    return {
      club_id: club.club_id,
      ship_id: primaryShip?.ship_id ?? null,
      season_id: season?.season_id ?? null,
      skipper: club.skipper?.skipper_name ?? '',
      gender: club.skipper?.gender ?? '',
      birthday: club.skipper?.birthday ?? '',
      club: club.club_name,
      ship: primaryShip?.ship_name ?? '',
      shipCategory: primaryShip?.category?.category_name ?? '',
      shipSize: primaryShip?.ship_size ? Number(primaryShip.ship_size) : 0,
      members: club.members ?? [],
      sponsors,
      season: season?.season_name ?? '',
    };
  }

  // ---------------------------------------------------------------------------
  // Internal transactional helpers
  // ---------------------------------------------------------------------------

  async #resolveSeason(seasonId, transaction) {
    const season = await Season.findByPk(seasonId, { transaction });
    if (!season) {
      throw new AppError(`Season #${seasonId} not found`, 404);
    }

    if (LOCKED_SEASON_STATUSES.has(season.status)) {
      throw new AppError(
        `Season "${season.season_name}" is already ${season.status.toLowerCase()} and cannot be used`, 409
      );
    }
    return season;
  }

  async #resolveCategory(categoryId, transaction) {
    const category = await Category.findByPk(categoryId, { transaction });
    if (!category) {
      throw new AppError(`Category #${categoryId} not found`, 404);
    }
    return category;
  }

async #resolveSkipper(skipperData, existingSkipperId, transaction) {
  const name = skipperData.skipper_name ? String(skipperData.skipper_name).trim() : null;

  // 1. If updating an existing crew's skipper and a new name is provided
  if (existingSkipperId && name) {
    const currentSkipper = await Skipper.findByPk(existingSkipperId, { transaction });
    const conflictingSkipper = await Skipper.findOne({
      where: { skipper_name: name },
      transaction,
    });

    // Another skipper already owns this name -> switch to that skipper
    if (conflictingSkipper && conflictingSkipper.skipper_id !== existingSkipperId) {
      await conflictingSkipper.update(
        {
          ...(skipperData.birthday ? { birthday: skipperData.birthday } : {}),
          ...(skipperData.gender ? { gender: skipperData.gender } : {}),
        },
        { transaction }
      );
      return conflictingSkipper;
    }

    // Rename current skipper and update optional fields
    if (currentSkipper) {
      await currentSkipper.update(
        {
          skipper_name: name,
          ...(skipperData.birthday ? { birthday: skipperData.birthday } : {}),
          ...(skipperData.gender ? { gender: skipperData.gender } : {}),
        },
        { transaction }
      );
      return currentSkipper;
    }
  }

  // 2. Lookup by existing ID or unique skipper_name
  let skipper =
    (existingSkipperId
      ? await Skipper.findByPk(existingSkipperId, { transaction })
      : null) ||
    (name ? await Skipper.findOne({ where: { skipper_name: name }, transaction }) : null);

  if (!skipper) {
    skipper = await Skipper.create(
      {
        skipper_name: name,
        birthday: skipperData.birthday,
        gender: skipperData.gender,
      },
      { transaction }
    );
  } else {
    await skipper.update(
      {
        ...(name ? { skipper_name: name } : {}),
        ...(skipperData.birthday ? { birthday: skipperData.birthday } : {}),
        ...(skipperData.gender ? { gender: skipperData.gender } : {}),
      },
      { transaction }
    );
  }

  return skipper;
}

  async #resolveClub(clubName, skipperId, existingClubId, transaction) {
    const name = String(clubName).trim();
    let club =
      (existingClubId
        ? await Club.findByPk(existingClubId, { transaction })
        : null) || (await Club.findOne({ where: { club_name: name }, transaction }));

    if (!club) {
      club = await Club.create(
        {
          club_name: name,
          skipper_id: skipperId,
        },
        { transaction }
      );
    } else {
      await club.update({ skipper_id: skipperId }, { transaction });
    }

    return club;
  }

  async #attachClubToSeason(seasonId, clubId, transaction) {
    const existingLink = await SeasonClub.findOne({
      where: { season_id: seasonId, club_id: clubId },
      transaction,
    });

    if (existingLink) {
      return existingLink;
    }

    const currentCount = await SeasonClub.count({
      where: { season_id: seasonId },
      transaction,
    });

    if (currentCount >= MAX_CLUBS_PER_SEASON) {
      throw new AppError(
        `A season cannot have more than ${MAX_CLUBS_PER_SEASON} clubs`,
        409
      );
    }

    return SeasonClub.create(
      { season_id: seasonId, club_id: clubId },
      { transaction }
    );
  }

  async #resolveShip(shipData, clubId, categoryId, existingShipId, transaction) {
    const name = String(shipData.ship_name).trim();
    let ship =
      (existingShipId
        ? await Ship.findByPk(existingShipId, { transaction })
        : null) || (await Ship.findOne({ where: { ship_name: name }, transaction }));

    if (!ship) {
      ship = await Ship.create(
        {
          ship_name: name,
          ship_size: shipData.ship_size,
          category_id: categoryId,
          club_id: clubId,
        },
        { transaction }
      );
    } else {
      await ship.update(
        {
          ship_size: shipData.ship_size ?? ship.ship_size,
          category_id: categoryId ?? ship.category_id,
          club_id: clubId,
        },
        { transaction }
      );
    }

    return ship;
  }

async #syncMembers(clubId, members = [], replaceExisting, transaction) {
  if (replaceExisting) {
    await ClubMember.destroy({ where: { club_id: clubId }, transaction });
  }

  if (!Array.isArray(members) || members.length === 0) return;

  const existingMembers = replaceExisting
    ? []
    : await ClubMember.findAll({
        where: { club_id: clubId },
        attributes: ['member_name'],
        transaction,
      });

  const seenNames = new Set(
    existingMembers.map((m) => String(m.member_name).trim().toLowerCase())
  );

  const payload = members.map((m) => {
    const trimmedName = String(m.member_name).trim();
    const key = trimmedName.toLowerCase();

    if (seenNames.has(key)) {
      throw new AppError(
        `Member "${trimmedName}" already exists in this club`,
        409
      );
    }
    seenNames.add(key);

    return {
      member_name: trimmedName,
      member_birthday: m.member_birthday ?? null,
      gender: m.gender,
      club_id: clubId,
    };
  });

  await ClubMember.bulkCreate(payload, { transaction });
}

async #syncSponsors(shipId, seasonId, sponsors = [], replaceExisting, transaction) {
  if (replaceExisting) {
    const destroyWhere = { ship_id: shipId };
    if (seasonId) {
      destroyWhere.season_id = seasonId;
    }
    await ShipSponsor.destroy({ where: destroyWhere, transaction });
  }

  if (!Array.isArray(sponsors) || sponsors.length === 0) return;

  const seenSponsorNames = new Set();

  for (const item of sponsors) {
    const sponsorName = String(item.sponsor_name).trim();
    const key = sponsorName.toLowerCase();

    if (seenSponsorNames.has(key)) {
      throw new AppError(
        `Duplicate sponsor "${sponsorName}" in request`,
        409
      );
    }
    seenSponsorNames.add(key);

    let sponsor = await Sponsor.findOne({
      where: { sponsor_name: sponsorName },
      transaction,
    });

    if (!sponsor) {
      sponsor = await Sponsor.create(
        {
          sponsor_name: sponsorName,
          gender: item.gender ?? null,
        },
        { transaction }
      );
    } else if (item.gender !== undefined) {
      await sponsor.update({ gender: item.gender }, { transaction });
    }

    if (!replaceExisting) {
      const existingLink = await ShipSponsor.findOne({
        where: {
          ship_id: shipId,
          sponsor_id: sponsor.sponsor_id,
          ...(seasonId ? { season_id: seasonId } : {}),
        },
        transaction,
      });

      if (existingLink) {
        throw new AppError(
          `Sponsor "${sponsorName}" is already assigned to this ship for this season`,
          409
        );
      }
    }

    await ShipSponsor.create(
      {
        ship_id: shipId,
        sponsor_id: sponsor.sponsor_id,
        season_id: seasonId,
        spent_money: item.spent_money ?? null,
      },
      { transaction }
    );
  }
}

  // ---------------------------------------------------------------------------
  // Create & Update (all-or-none transactions)
  // ---------------------------------------------------------------------------

  /**
   * Creates a crew (skipper, club, season_clubs link, ship, club_members, ship_sponsors)
   * atomically in a single transaction.
   *
   * @param {object} input
   * @returns {Promise<CrewInfoDetails | null>}
   */
async createCrew(input) {
  const clubId = await db.transaction(async (transaction) => {
    await this.#resolveSeason(input.season_id, transaction);
    await this.#resolveCategory(input.category_id, transaction);

    const skipper = await this.#resolveSkipper(
      {
        skipper_name: input.skipper_name,
        birthday: input.birthday,
        gender: input.gender,
      },
      null,
      transaction
    );

    const club = await this.#resolveClub(
      input.club_name,
      skipper.skipper_id,
      null,
      transaction
    );

    const alreadyInSeason = await SeasonClub.findOne({
      where: { season_id: input.season_id, club_id: club.club_id },
      transaction,
    });

    if (alreadyInSeason) {
      throw new AppError(
        `Club "${club.club_name}" is already registered for this season`,
        409
      );
    }

    await this.#attachClubToSeason(input.season_id, club.club_id, transaction);

    const ship = await this.#resolveShip(
      {
        ship_name: input.ship_name,
        ship_size: input.ship_size,
      },
      club.club_id,
      input.category_id,
      null,
      transaction
    );

    await this.#syncMembers(club.club_id, input.members, false, transaction);
    await this.#syncSponsors(
      ship.ship_id,
      input.season_id,
      input.sponsors,
      false,
      transaction
    );

    return club.club_id;
  });

  return this.findCrew(clubId, input.season_id);
}

  /**
   * Updates an existing crew (skipper, club, season link, ship, members, sponsors)
   * atomically in a single transaction.
   *
   * @param {number} clubId
   * @param {object} input
   * @returns {Promise<CrewInfoDetails | null>}
   */
  async updateCrew(clubId, input) {
    const resultSeasonId = await db.transaction(async (transaction) => {
      const existingClub = await Club.findByPk(clubId, { transaction });
      if (!existingClub) {
        return null;
      }

      const season = await this.#resolveSeason(input.season_id, transaction);
      if (input.category_id) {
        await this.#resolveCategory(input.category_id, transaction);
      }

      const skipper = await this.#resolveSkipper(
        {
          skipper_name: input.skipper_name,
          birthday: input.birthday,
          gender: input.gender,
        },
        existingClub.skipper_id,
        transaction
      );

      const club = await this.#resolveClub(
        input.club_name ?? existingClub.club_name,
        skipper.skipper_id,
        existingClub.club_id,
        transaction
      );

      await this.#attachClubToSeason(season.season_id, club.club_id, transaction);

      const existingShip = await Ship.findOne({
        where: { club_id: club.club_id },
        transaction,
      });

      const ship = await this.#resolveShip(
        {
          ship_name: input.ship_name ?? existingShip?.ship_name,
          ship_size: input.ship_size ?? existingShip?.ship_size,
        },
        club.club_id,
        input.category_id ?? existingShip?.category_id,
        existingShip?.ship_id ?? null,
        transaction
      );

      if (Array.isArray(input.members)) {
        await this.#syncMembers(club.club_id, input.members, true, transaction);
      }

      if (Array.isArray(input.sponsors)) {
        await this.#syncSponsors(
          ship.ship_id,
          season.season_id,
          input.sponsors,
          true,
          transaction
        );
      }

      return season.season_id;
    });

    if (resultSeasonId === null) return null;
    return this.findCrew(clubId, resultSeasonId);
  }
}

export default new CrewService();
