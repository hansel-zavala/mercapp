// src/services/usuario.service.js
const { Usuario } = require('../models/mysql');

const createUserService = async (userData) => {
  try {
    const nuevoUsuario = await Usuario.create(userData);
    
    nuevoUsuario.password_hash = undefined; 
    return nuevoUsuario;

  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      throw new Error('El email ya está en uso');
    }
    throw new Error(`Error al crear el usuario: ${error.message}`);
  }
};

const getAllUsersService = async () => {
  try {
    const usuarios = await Usuario.findAll({
      attributes: { exclude: ['password_hash'] } 
    });
    return usuarios;
  } catch (error) {
    throw new Error(`Error al obtener los usuarios: ${error.message}`);
  }
};

const getUserByIdService = async (id) => {
  try {
    const usuario = await Usuario.findByPk(id, {
      attributes: { exclude: ['password_hash'] }
    });
    return usuario;
  } catch (error) {
    throw new Error(`Error al buscar el usuario: ${error.message}`);
  }
};

const updateUserService = async (id, updateData) => {
  try {
    const usuario = await Usuario.findByPk(id);
    if (!usuario) {
      return null;
    }

    const usuarioActualizado = await usuario.update(updateData);
    
    usuarioActualizado.password_hash = undefined;
    return usuarioActualizado;
  } catch (error) {
    throw new Error(`Error al actualizar el usuario: ${error.message}`);
  }
};

const deleteUserService = async (id) => {
  try {
    const usuario = await Usuario.findByPk(id);
    if (!usuario) {
      return null;
    }

    await usuario.destroy();
    return true;
  } catch (error) {
    throw new Error(`Error al eliminar el usuario: ${error.message}`);
  }
};

module.exports = {
  createUserService,
  getAllUsersService,
  getUserByIdService,
  updateUserService,
  deleteUserService,
};