/**
 * @typedef {object} CrewInfoResult
  * @property {string} skipper
  * @property {string} gender
  * @property {string} club
  * @property {string} ship
  * @property {number} membersCount
  * @property {number} sponsorsCount
  * 
 * @typedef {object} CrewInfoDetails
  * @property {string} skipper
  * @property {string} gender
  * @property {string} birthday
  * @property {string} club
  * @property {string} ship
  * @property {string} shipCategory
  * @property {number} shipSize
  * @property {Array} members
  * @property {Array} sponsors
  * @property {string} season
 */

export class CrewService 
{
    /**
     * Fetches all crews (paginated & filtered).
     * @returns {Promise<Array<import('sequelize').Model>>}
    */
    async findCrewsWith() {
        
    }

    /**
     * Fetches one crew and all of its informations.
     * @param {number} id
     * @returns {Promise<Array<import('sequelize').Model>>}
    */
    async findCrew(id) {

    }
}

export default new CrewService;
