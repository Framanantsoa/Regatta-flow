import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function defineStage(sequelize) {
  return sequelize.define(
    'Stage',
    {
      stage_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      stage_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      scheduled_at: {
        type: DataTypes.DATE(3),
        allowNull: false,
        unique: 'uq_stages_scheduled_at',
      },
      timezone_offset: {
        type: DataTypes.STRING(6),
        allowNull: false,
        defaultValue: '+00:00',
      },
      stage_type: {
        type: DataTypes.ENUM('HEAT', 'SEMIFINAL', 'FINAL'),
        allowNull: false,
        defaultValue: 'HEAT',
      },
      starting_port: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      finishing_port: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      season_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: 'stages',
      timestamps: true,
      paranoid: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      deletedAt: 'deleted_at',
      indexes: [
        {
          name: 'idx_stages_deleted_at',
          fields: ['deleted_at'],
        },
      ],
    }
  );
}
