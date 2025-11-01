// src/models/mysql/TipoPerfil.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/mysql');

const TipoPerfil = sequelize.define('TipoPerfil', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
}, {
  tableName: 'tipo_perfiles',
  timestamps: false,
});

module.exports = TipoPerfil;