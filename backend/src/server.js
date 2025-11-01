// src/server.js
const app = require('./app');
const { sequelize } = require('./config/mysql');
require('./models/mysql');
const connectMongo = require('./config/mongo');
require('dotenv').config();

const PORT = process.env.PORT || 3001;

const startServer = async () => {
  try {
    await connectMongo();
    console.log('--- Sincronizando modelos de MySQL... ---');
    await sequelize.sync({ force: false }); 
    console.log('Conexión y sincronización de MySQL exitosa.');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

startServer();