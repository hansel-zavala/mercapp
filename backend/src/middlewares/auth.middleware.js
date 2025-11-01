// src/middlewares/auth.middleware.js
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models/mysql');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded.usuario;
            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'No autorizado, token inválido' });
        }
}
    if (!token) {
        res.status(401).json({ message: 'No autorizado, token no proporcionado' });
    }
};

module.exports = { protect };