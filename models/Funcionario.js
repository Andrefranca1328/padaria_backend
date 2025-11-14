const { DataTypes } = require('sequelize');
const sequelize = require('../models/db');

const Funcionario = sequelize.define('Funcionario', {
  codigo: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  cargo: {
    type: DataTypes.STRING(50), 
    allowNull: false,
  },
}, {
  tableName: 'Funcionarios',
  timestamps: false,
});

module.exports = Funcionario;