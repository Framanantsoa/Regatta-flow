import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function defineSeason(sequelize) {
  return sequelize.define(
    'Season',
    {
      season_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      season_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: 'uq_seasons_season_name',
      },
      season_year: {
        type: DataTypes.SMALLINT.UNSIGNED,
        allowNull: false,
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('UPCOMING', 'ACTIVE', 'COMPLETED', 'ARCHIVED'),
        allowNull: false,
        defaultValue: 'UPCOMING',
      },
    },
    {
      tableName: 'seasons',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
}
