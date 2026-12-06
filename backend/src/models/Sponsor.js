import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function defineSponsor(sequelize) {
  return sequelize.define(
    'Sponsor',
    {
      sponsor_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      sponsor_name: {
        type: DataTypes.STRING(70),
        allowNull: false,
      },
      gender: {
        type: DataTypes.ENUM('MALE', 'FEMALE'),
        allowNull: true,
      },
    },
    {
      tableName: 'sponsors',
      timestamps: false,
    }
  );
}