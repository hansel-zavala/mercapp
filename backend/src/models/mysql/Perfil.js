// src/models/mysql/Perfil.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/mysql');

const Perfil = sequelize.define('Perfil', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre_publico: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  biografia: {
    type: DataTypes.TEXT,
  },
  telefono_contacto: {
    type: DataTypes.STRING,
  },
  ubicacion_dept: {
    type: DataTypes.STRING,
  },
  ubicacion_ciudad: {
    type: DataTypes.STRING,
  },
  foto_perfil_url: {
    type: DataTypes.STRING,
  },
}, {
  tableName: 'perfiles',
  timestamps: true,
});

module.exports = Perfil;