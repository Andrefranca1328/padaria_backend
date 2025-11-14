const { DataTypes } = require('sequelize');
const sequelize = require('../models/db');

const Venda = sequelize.define('Venda', {
  numero: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  data_hora: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  tipo_pagamento: {
    type: DataTypes.ENUM('dinheiro', 'cartão', 'pix', 'fiado'),
    allowNull: false,
  },
  valor_total: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true, 
  }
}, {
  tableName: 'Vendas',
  timestamps: false,
});

module.exports = Venda;