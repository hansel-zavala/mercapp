// src/controllers/usuario.controller.js
const usuarioService = require('../services/usuario.service');

const createUsuario = async (req, res) => {
  try {
    const { nombre, apellido, email, password } = req.body;

    const nuevoUsuario = await usuarioService.createUserService({
      nombre,
      apellido,
      email,
      password_hash: password,
    });

    res.status(201).json(nuevoUsuario);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getAllUsuarios = async (req, res) => {
  try {
    const usuarios = await usuarioService.getAllUsersService();
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUsuarioById = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await usuarioService.getUserByIdService(id);

    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (updateData.password) {
      updateData.password_hash = updateData.password;
      delete updateData.password;
    }

    const usuarioActualizado = await usuarioService.updateUserService(id, updateData);

    if (!usuarioActualizado) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.status(200).json(usuarioActualizado);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const resultado = await usuarioService.deleteUserService(id);

    if (!resultado) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.status(204).send(); 
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createUsuario,
  getAllUsuarios,
  getUsuarioById,
  updateUsuario,
  deleteUsuario,
};