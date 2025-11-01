// src/routes/producto.route.js
const express = require('express');
const router = express.Router();

const {
  createProducto,
  getProductoPublico,
  getProductosPorPerfil,
  updateProducto,
  deleteProducto,
} = require('../controllers/producto.controller');

const { protect } = require('../middlewares/auth.middleware');
const {
  validateCreateProducto,
  handleValidationErrors,
} = require('../middlewares/producto.middleware');

router.post(
  '/',
  protect,
  validateCreateProducto,
  handleValidationErrors,
  createProducto
);

router.get('/perfil/:perfilId', getProductosPorPerfil);
router.get('/:id', getProductoPublico);
router.put('/:id', protect, updateProducto);
router.delete('/:id', protect, deleteProducto);


module.exports = router;