// src/models/mysql/Index.js
const { sequelize } = require('../../config/mysql');
const Usuario = require('./Usuario');
const TipoPerfil = require('./TipoPerfil');
const Perfil = require('./Perfil');
const Categoria = require('./Categoria');
const Producto = require('./Producto');
const Servicio = require('./Servicio');

Usuario.hasOne(Perfil, {foreignKey: 'usuario_id', as: 'perfil' });
Perfil.belongsTo(Usuario, {foreignKey: 'usuario_id', as: 'usuario' });

TipoPerfil.hasMany(Perfil, {foreignKey: 'tipo_perfil_id', as: 'perfiles' });
Perfil.belongsTo(TipoPerfil, {foreignKey: 'tipo_perfil_id', as: 'tipo'});

Categoria.hasMany(Producto, { foreignKey: 'categoria_id', as: 'productos' });
Producto.belongsTo(Categoria, { foreignKey: 'categoria_id', as: 'categoria' });

Categoria.hasMany(Servicio, { foreignKey: 'categoria_id', as: 'servicios' });
Servicio.belongsTo(Categoria, { foreignKey: 'categoria_id', as: 'categoria' });

module.exports = {
  sequelize,
  Usuario,
  TipoPerfil,
  Perfil,
  Categoria,
  Producto,
  Servicio
};