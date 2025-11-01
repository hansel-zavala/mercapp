// src/controllers/producto.controller.js
const productoService = require('../services/producto.service');

const createProducto = async (req, res) => {
  try {
    const usuarioId = req.user.id;
    const productoData = req.body;
    
    const nuevoProducto = await productoService.createProductoService(productoData, usuarioId);
    res.status(201).json(nuevoProducto);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getProductoPublico = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await productoService.getProductoByIdService(id);
    res.status(200).json(producto);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

const getProductosPorPerfil = async (req, res) => {
  try {
    const { perfilId } = req.params;
    const productos = await productoService.getProductosByPerfilService(perfilId);
    res.status(200).json(productos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const usuarioId = req.user.id;
    const updateData = req.body;

    const productoActualizado = await productoService.updateProductoService(id, updateData, usuarioId);
    res.status(200).json(productoActualizado);
  } catch (error) {
    res.status(403).json({ message: error.message });
  }
};

const deleteProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const usuarioId = req.user.id;

    await productoService.deleteProductoService(id, usuarioId);
    res.status(204).send();
  } catch (error) {
    res.status(403).json({ message: error.message });
  }
};

module.exports = {
  createProducto,
  getProductoPublico,
  getProductosPorPerfil,
  updateProducto,
  deleteProducto,
};