import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function definePort(sequelize) {
  return sequelize.define(
    'Port',
    {
      port_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      port_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      image_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
    },
    {
      tableName: 'ports',
      timestamps: false,
    }
  );
}
