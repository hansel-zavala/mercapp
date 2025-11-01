// src/services/producto.service.js
const { Producto, Perfil, Categoria } = require('../models/mysql');

const createProductoService = async (productoData, usuarioId) => {
  try {
    const perfil = await Perfil.findOne({ where: { usuario_id: usuarioId } });
    if (!perfil) {
      throw new Error('Debes crear un perfil de vendedor primero');
    }
    const categoria = await Categoria.findByPk(productoData.categoria_id);
    if (!categoria) {
      throw new Error('La categoría no es válida');
    }
    if (categoria.es_servicio) {
      throw new Error('Esta categoría es para servicios, no para productos');
    }
    const datosCompletos = {
      ...productoData,
      perfil_id: perfil.id,
    };

    const nuevoProducto = await Producto.create(datosCompletos);
    return nuevoProducto;

  } catch (error) {
    throw new Error(`Error al crear el producto: ${error.message}`);
  }
};

const getProductoByIdService = async (productoId) => {
  const producto = await Producto.findByPk(productoId, {
    include: [
      {
        model: Perfil,
        as: 'vendedor',
        attributes: ['id', 'nombre_publico', 'foto_perfil_url'],
      },
      {
        model: Categoria,
        as: 'categoria',
        attributes: ['nombre'],
      },
    ],
  });
  if (!producto) {
    throw new Error('Producto no encontrado');
  }
  return producto;
};

const getProductosByPerfilService = async (perfilId) => {
  return await Producto.findAll({
    where: { perfil_id: perfilId },
    include: [{ model: Categoria, as: 'categoria', attributes: ['nombre'] }],
  });
};

const updateProductoService = async (productoId, updateData, usuarioId) => {
  try {
    const perfil = await Perfil.findOne({ where: { usuario_id: usuarioId } });
    if (!perfil) {
      throw new Error('No tienes un perfil de vendedor');
    }

    const producto = await Producto.findByPk(productoId);
    if (!producto) {
      throw new Error('Producto no encontrado');
    }

    if (producto.perfil_id !== perfil.id) {
      throw new Error('No tienes permiso para editar este producto');
    }

    const productoActualizado = await producto.update(updateData);
    return productoActualizado;

  } catch (error) {
    throw new Error(`Error al actualizar el producto: ${error.message}`);
  }
};

const deleteProductoService = async (productoId, usuarioId) => {
  try {
    const perfil = await Perfil.findOne({ where: { usuario_id: usuarioId } });
    if (!perfil) {
      throw new Error('No tienes un perfil de vendedor');
    }

    const producto = await Producto.findByPk(productoId);
    if (!producto) {
      throw new Error('Producto no encontrado');
    }

    if (producto.perfil_id !== perfil.id) {
      throw new Error('No tienes permiso para eliminar este producto');
    }

    await producto.destroy();
    return true;

  } catch (error) {
    throw new Error(`Error al eliminar el producto: ${error.message}`);
  }
};


module.exports = {
  createProductoService,
  getProductoByIdService,
  getProductosByPerfilService,
  updateProductoService,
  deleteProductoService,
};