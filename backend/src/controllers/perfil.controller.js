// src/controllers/perfil.controller.js
const perfilService = require('../services/perfil.service');

const createPerfil = async (req, res) => {
  try {
    const usuarioId = req.user.id; 
    const perfilData = req.body;

    const nuevoPerfil = await perfilService.createPerfilService(perfilData, usuarioId);
    res.status(201).json(nuevoPerfil);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getMiPerfil = async (req, res) => {
  try {
    const usuarioId = req.user.id;
    const { Perfil } = require('../models/mysql');
    const perfilEncontrado = await Perfil.findOne({ where: { usuario_id: usuarioId } });

    if (!perfilEncontrado) {
      return res.status(404).json({ message: 'Aún no has creado un perfil' });
    }
    
    const perfilCompleto = await perfilService.getPerfilByIdService(perfilEncontrado.id);
    res.status(200).json(perfilCompleto);
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPerfilPublico = async (req, res) => {
  try {
    const { id } = req.params;
    const perfil = await perfilService.getPerfilByIdService(id);

    if (!perfil) {
      return res.status(404).json({ message: 'Perfil no encontrado' });
    }
    res.status(200).json(perfil);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateMiPerfil = async (req, res) => {
  try {
    const usuarioId = req.user.id;
    const updateData = req.body;

    const perfilActualizado = await perfilService.updatePerfilService(usuarioId, updateData);
    res.status(200).json(perfilActualizado);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

const deleteMiPerfil = async (req, res) => {
  try {
    const usuarioId = req.user.id;
    await perfilService.deletePerfilService(usuarioId);
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

module.exports = {
  createPerfil,
  getMiPerfil,
  getPerfilPublico,
  updateMiPerfil,
  deleteMiPerfil,
};