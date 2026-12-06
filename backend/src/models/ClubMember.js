import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function defineClubMember(sequelize) {
  return sequelize.define(
    'ClubMember',
    {
      member_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      member_name: {
        type: DataTypes.STRING(70),
        allowNull: false,
      },
      member_birthday: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      gender: {
        type: DataTypes.ENUM('MALE', 'FEMALE'),
        allowNull: false,
      },
      club_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: 'club_members',
      timestamps: false,
    }
  );
}