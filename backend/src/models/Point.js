import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function definePoint(sequelize) {
  return sequelize.define(
    'Point',
    {
      point_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      point_value: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: 'points',
      timestamps: false,
    }
  );
}
