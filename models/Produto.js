const { DataTypes } = require('sequelize');
const sequelize = require('../models/db');

const Produto = sequelize.define('Produto', {
  codigo: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  tipo: {
    type: DataTypes.STRING(50), 
    allowNull: false,
  },
  unidade_medida: {
    type: DataTypes.STRING(10), 
    allowNull: false,
  },
  preco: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
}, {
  tableName: 'Produtos',
  timestamps: false,
});

module.exports = Produto;