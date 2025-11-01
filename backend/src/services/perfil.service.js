// src/services/perfil.service.js
const { Perfil, Usuario, TipoPerfil } = require('../models/mysql');

const createPerfilService = async (perfilData, usuarioId) => {
  try {
    const perfilExistente = await Perfil.findOne({ where: { usuario_id: usuarioId } });
    if (perfilExistente) {
      throw new Error('Este usuario ya tiene un perfil');
    }
    const tipoPerfil = await TipoPerfil.findByPk(perfilData.tipo_perfil_id);
    if (!tipoPerfil) {
      throw new Error('El tipo de perfil no es válido');
    }
    const datosCompletos = {
      ...perfilData,
      usuario_id: usuarioId,
    };

    const nuevoPerfil = await Perfil.create(datosCompletos);
    return nuevoPerfil;

  } catch (error) {
    throw new Error(`Error al crear el perfil: ${error.message}`);
  }
};

const getPerfilByIdService = async (id) => {
  try {
    const perfil = await Perfil.findByPk(id, {
      include: [
        {
          model: Usuario,
          as: 'usuario',
          attributes: ['nombre', 'apellido', 'email'],
        },
        {
          model: TipoPerfil,
          as: 'tipo',
          attributes: ['nombre'],
        },
      ],
    });
    return perfil;
  } catch (error) {
    throw new Error(`Error al buscar el perfil: ${error.message}`);
  }
};

const updatePerfilService = async (usuarioId, updateData) => {
  try {
    const perfil = await Perfil.findOne({ where: { usuario_id: usuarioId } });
    if (!perfil) {
      throw new Error('Perfil no encontrado o no te pertenece');
    }

    delete updateData.usuario_id;

    const perfilActualizado = await perfil.update(updateData);
    return perfilActualizado;

  } catch (error) {
    throw new Error(`Error al actualizar el perfil: ${error.message}`);
  }
};

const deletePerfilService = async (usuarioId) => {
  try {
    const perfil = await Perfil.findOne({ where: { usuario_id: usuarioId } });
    if (!perfil) {
      throw new Error('Perfil no encontrado o no te pertenece');
    }

    await perfil.destroy();
    return true;
  } catch (error) {
    throw new Error(`Error al eliminar el perfil: ${error.message}`);
  }
};

module.exports = {
  createPerfilService,
  getPerfilByIdService,
  updatePerfilService,
  deletePerfilService,
};