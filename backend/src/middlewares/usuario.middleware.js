// src/middlewares/usuario.middleware.js
const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const validateCreateUser = [
  check('nombre')
    .exists()
    .withMessage('El nombre es requerido')
    .isString()
    .notEmpty()
    .withMessage('El nombre no puede estar vacío'),

  check('apellido')
    .exists()
    .withMessage('El apellido es requerido')
    .isString()
    .notEmpty()
    .withMessage('El apellido no puede estar vacío'),

  check('email')
    .exists()
    .withMessage('El email es requerido')
    .isEmail()
    .withMessage('Debe ser un formato de email válido'),

  check('password')
    .exists()
    .withMessage('La contraseña es requerida')
    .isLength({ min: 6 })
    .withMessage('La contraseña debe tener al menos 6 caracteres'),
];

module.exports = {
  validateCreateUser,
  handleValidationErrors,
};