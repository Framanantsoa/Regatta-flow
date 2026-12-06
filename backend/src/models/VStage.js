import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function defineVStage(sequelize) {
  return sequelize.define(
    'VStage',
    {
      stage_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
      stage_name: {
        type: DataTypes.STRING(50),
      },
      scheduled_at: {
        type: DataTypes.DATE(3),
      },
      timezone_offset: {
        type: DataTypes.STRING(6),
      },
      stage_type: {
        type: DataTypes.ENUM('HEAT', 'SEMIFINAL', 'FINAL'),
      },
      season_id: {
        type: DataTypes.INTEGER,
      },
      season_name: {
        type: DataTypes.STRING(50),
      },
      created_at: {
        type: DataTypes.DATE(3),
      },
      updated_at: {
        type: DataTypes.DATE(3),
      },
      deleted_at: {
        type: DataTypes.DATE(3),
      },
      starting_port_id: {
        type: DataTypes.INTEGER,
      },
      starting_port: {
        type: DataTypes.STRING(50),
      },
      finishing_port_id: {
        type: DataTypes.INTEGER,
      },
      finishing_port: {
        type: DataTypes.STRING(50),
      },
      distance_nm: {
        type: DataTypes.DECIMAL(7, 2),
      },
    },
    {
      tableName: 'v_stages',
      timestamps: false,
    }
  );
}
