// src/config/mysql.js

const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_MYSQL_NAME,
  process.env.DB_MYSQL_USER,
  process.env.DB_MYSQL_PASS,
  {
    host: process.env.DB_MYSQL_HOST,
    dialect: process.env.DB_MYSQL_DIALECT,
    logging: false,
  }
);

module.exports = { sequelize };