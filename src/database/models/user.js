'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class user extends Model {
    static associate(models) {

    }
  }
  user.init({
    email: { type: DataTypes.STRING, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    deleted_at : {type : DataTypes.DATE, allowNull:true, defaultValue: null},
  }, {
    sequelize,
    modelName: 'user',
    tableName: "user"
  });
  return user;
};