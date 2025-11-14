const { DataTypes } = require('sequelize');
const sequelize = require('../models/db');

const Cliente = sequelize.define('Cliente', {
  codigo: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  endereco: {
    type: DataTypes.STRING(255),
  },
  telefone: {
    type: DataTypes.STRING(20),
  },
  status: {
    type: DataTypes.ENUM('bom', 'médio', 'ruim'),
    allowNull: false,
    defaultValue: 'bom',
  },
  limite_fiado: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00,
  },
}, {
  tableName: 'Clientes',
  timestamps: false,
});

module.exports = Cliente;