// src/middlewares/producto.middleware.js
const { check } = require('express-validator');
const { handleValidationErrors } = require('./usuario.middleware');

const validateCreateProducto = [
  check('nombre')
    .exists()
    .notEmpty()
    .withMessage('El nombre del producto es requerido'),

  check('precio')
    .exists()
    .isDecimal({ decimal_digits: '1,2' })
    .withMessage('El precio debe ser un número decimal (ej: 10.99)')
    .custom((value) => {
      if (value <= 0) {
        throw new Error('El precio debe ser mayor a 0');
      }
      return true;
    }),

  check('stock')
    .exists()
    .isInt({ min: 0 })
    .withMessage('El stock debe ser un número entero (0 o más)'),

  check('categoria_id')
    .exists()
    .isInt({ min: 1 })
    .withMessage('La categoría es requerida'),
  
  check('descripcion')
    .optional()
    .isString(),
];

module.exports = {
  validateCreateProducto,
  handleValidationErrors,
};