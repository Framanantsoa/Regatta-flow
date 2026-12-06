import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function definePortDistance(sequelize) {
  return sequelize.define(
    'PortDistance',
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      port_a_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      port_b_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      distance_nm: {
        type: DataTypes.DECIMAL(7, 2),
        allowNull: false,
      },
    },
    {
      tableName: 'port_distances',
      timestamps: false,
      indexes: [
        {
          name: 'uq_port_distances_pair',
          unique: true,
          fields: ['port_a_id', 'port_b_id'],
        },
      ],
    }
  );
}