// src/app.js
const express = require('express');
const cors = require('cors');

//rutas
const usuarioRoutes = require('./routes/usuario.route');
const authRoutes = require('./routes/auth.route');
const perfilRoutes = require('./routes/perfil.route');
const productoRoutes = require('./routes/producto.route');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/perfiles', perfilRoutes);
app.use('/api/productos', productoRoutes);

module.exports = app;