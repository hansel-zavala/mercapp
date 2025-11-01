// src/middlewares/perfil.middleware.js
const { check, validationResult } = require('express-validator');
const { handleValidationErrors } = require('./usuario.middleware');

const validateCreatePerfil = [
    check('nombre_publico')
    .exists()
    .notEmpty()
    .withMessage('El nombre público del perfil es requerido'),

    check('tipo_perfil_id')
    .exists()
    .withMessage('El tipo de perfil es requerido')
    .isInt({ min: 1 })
    .withMessage('El tipo de perfil debe ser un número entero positivo'),

    check('biografia')
    .optional()
    .isString()
    .withMessage('La biografía debe ser una cadena de texto'),

    check('telefono')
    .optional()
    .isMobilePhone()
    .withMessage('El teléfono debe ser un número de teléfono válido'),
];

module.exports = {
    validateCreatePerfil,
    handleValidationErrors,
};