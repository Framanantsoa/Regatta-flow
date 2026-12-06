import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function defineRanking(sequelize) {
  return sequelize.define(
    'Ranking',
    {
      ranking_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      stage_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      ship_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      finish_position: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      elapsed_times: {
        type: DataTypes.TIME(3),
        allowNull: true,
      },
      race_status: {
        type: DataTypes.ENUM('FINISHED', 'DNF', 'DNS', 'DSQ'),
        allowNull: false,
        defaultValue: 'FINISHED',
      },
      point_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: 'rankings',
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ['stage_id', 'ship_id'],
        },
      ],
    }
  );
}
