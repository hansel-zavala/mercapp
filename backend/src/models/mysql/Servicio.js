// src/models/mysql/Servicio.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/mysql');

const Servicio = sequelize.define('Servicio', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descripcion: {
    type: DataTypes.TEXT,
  },
  tarifa_tipo: {
    type: DataTypes.ENUM('Por hora', 'Por proyecto', 'A convenir', 'Gratuito'),
    allowNull: false,
    defaultValue: 'A convenir',
  },
  tarifa_estimada: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    defaultValue: 0.00,
  },
  area_cobertura: {
    type: DataTypes.STRING,
  },
  imagen_url: {
    type: DataTypes.STRING,
  }
}, {
  tableName: 'servicios',
  timestamps: true,
});

module.exports = Servicio;