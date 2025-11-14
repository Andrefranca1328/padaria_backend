const { DataTypes } = require('sequelize');
const sequelize = require('../models/db');

const ItemVenda = sequelize.define('ItemVenda', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  quantidade: {
    type: DataTypes.DECIMAL(10, 3), 
    allowNull: false,
  },
  preco_unitario_venda: {
    type: DataTypes.DECIMAL(10, 2), 
    allowNull: false,
  },
}, {
  tableName: 'ItensVenda',
  timestamps: false,
});

module.exports = ItemVenda;