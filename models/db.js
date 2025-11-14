// ...existing code...
const { Sequelize } = require('sequelize');

const HOST_NAME = process.env.DB_HOST || '127.0.0.1';

const sequelize = new Sequelize('minha_base', 'user', 'user123', {
  host: HOST_NAME,
  dialect: 'mysql',
  port: process.env.DB_PORT || 3306,
  define: {
    freezeTableName: true 
  },
  logging: false, 
});

module.exports = sequelize;
// ...existing code...