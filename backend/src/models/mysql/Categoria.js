// src/models/mysql/Categoria.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/mysql');

const Categoria = sequelize.define('Categoria', {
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
  es_servicio: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
}, {
  tableName: 'categorias',
  timestamps: false,
});

module.exports = Categoria;