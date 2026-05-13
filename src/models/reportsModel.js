import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Report = sequelize.define('report', {

  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },

  region: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  item: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  unit: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  subscribes: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
}, {
  timestamps: false,
  underscored: true
});


export default Report;