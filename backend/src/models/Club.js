import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function defineClub(sequelize) {
  return sequelize.define(
    'Club',
    {
      club_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      club_name: {
        type: DataTypes.STRING(80),
        allowNull: false,
      },
      skipper_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: 'clubs',
      timestamps: false,
    }
  );
}
