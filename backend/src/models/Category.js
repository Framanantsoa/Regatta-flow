import { DataTypes } from 'sequelize';

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
export default function defineCategory(sequelize) {
  return sequelize.define(
    'Category',
    {
      category_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      category_name: {
        type: DataTypes.STRING(40),
        allowNull: false,
      },
    },
    {
      tableName: 'categories',
      timestamps: false,
    }
  );
}
