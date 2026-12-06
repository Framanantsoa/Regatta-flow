import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function defineSkipper(sequelize) {
  return sequelize.define(
    'Skipper',
    {
      skipper_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      skipper_name: {
        type: DataTypes.STRING(70),
        allowNull: false,
      },
      birthday: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      gender: {
        type: DataTypes.ENUM('MALE', 'FEMALE'),
        allowNull: false,
      },
    },
    {
      tableName: 'skippers',
      timestamps: false,
    }
  );
}
