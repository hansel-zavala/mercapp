// src/services/auth.service.js
const { Usuario } = require('../models/mysql');
const jwt = require('jsonwebtoken');

const loginService = async (email, password) => {
  try {
    const usuario = await Usuario.findOne({ where: { email } });
    
    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }

     const isMatch = await usuario.comparePassword(password);
    
     if (!isMatch) {
      throw new Error('Credenciales incorrecta');
    }

    const payload = {
        usuario: {
            id: usuario.id,
            email: usuario.email,
            nombre: usuario.nombre,
        },
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

    return { token, usuario: payload.usuario };
  } catch (error) {
    throw new Error(`Error en el login: ${error.message}`);
  }
};

module.exports = { loginService, };