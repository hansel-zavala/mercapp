// src/routes/usuario.route.js
const express = require('express');
const router = express.Router();

const {
  createUsuario,
  getAllUsuarios,
  getUsuarioById,
  updateUsuario,
  deleteUsuario,
} = require('../controllers/usuario.controller');

const {
  validateCreateUser,
  handleValidationErrors,
} = require('../middlewares/usuario.middleware');

router.post(
  '/', 
  validateCreateUser,
  handleValidationErrors,
  createUsuario
);

router.get('/', getAllUsuarios);
router.get('/:id', getUsuarioById);
router.put('/:id', updateUsuario);
router.delete('/:id', deleteUsuario);


module.exports = router;