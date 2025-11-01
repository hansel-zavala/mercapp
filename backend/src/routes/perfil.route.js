// src/routes/perfil.route.js
const express = require('express');
const router = express.Router();

const {
  createPerfil,
  getMiPerfil,
  getPerfilPublico,
  updateMiPerfil,
  deleteMiPerfil,
} = require('../controllers/perfil.controller');

const { protect } = require('../middlewares/auth.middleware');

const {
  validateCreatePerfil,
  handleValidationErrors,
} = require('../middlewares/perfil.middleware');

router.post(
  '/',
  protect,
  validateCreatePerfil,
  handleValidationErrors,
  createPerfil
);

router.get('/me', protect, getMiPerfil);
router.put('/me', protect, updateMiPerfil);
router.delete('/me', protect, deleteMiPerfil);
router.get('/:id', getPerfilPublico);


module.exports = router;