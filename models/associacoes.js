const Venda = require('./Venda');
const ItemVenda = require('./ItemVenda');
const Funcionario = require('./Funcionario'); 
const Cliente = require('./Cliente');       
const Produto = require('./produto');       

function configurarAssociacoes() {

  Venda.belongsTo(Funcionario, { foreignKey: 'id_funcionario', as: 'funcionarioResponsavel' });
  Funcionario.hasMany(Venda, { foreignKey: 'id_funcionario' });


  Venda.belongsTo(Cliente, { foreignKey: 'id_cliente', as: 'cliente', allowNull: true });
  Cliente.hasMany(Venda, { foreignKey: 'id_cliente' });

  Venda.hasMany(ItemVenda, { foreignKey: 'numero_venda', as: 'itens' });
  ItemVenda.belongsTo(Venda, { foreignKey: 'numero_venda' });

  ItemVenda.belongsTo(Produto, { foreignKey: 'codigo_produto', as: 'produtoDetalhe' });
  Produto.hasMany(ItemVenda, { foreignKey: 'codigo_produto' });
}

module.exports = configurarAssociacoes;