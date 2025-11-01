// src/controllers/auth.controller.js
const authService = require('../services/auth.service');
const { validationResult } = require('express-validator');

const loginUsuario = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    try {
        const { token, usuario } = await authService.loginService(email, password);
        res.status(200).json({message: 'Login exitoso', token, usuario });
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};

module.exports = { loginUsuario };