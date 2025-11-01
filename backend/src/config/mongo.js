// src/config/mongo.js

const mongoose = require('mongoose');
require('dotenv').config();

const MONGO_URI = process.env.DB_MONGO_URI;

const connectMongo = async () => {
  try {
    const mongooseOptions = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    };
    await mongoose.connect(MONGO_URI, mongooseOptions);
    console.log('Conexión a MongoDB establecida exitosamente.');

  } catch (error) {
    console.error('No se pudo conectar a MongoDB:', error);
    process.exit(1);
  }
};

module.exports = connectMongo;