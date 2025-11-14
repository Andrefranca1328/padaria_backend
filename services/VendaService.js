const sequelize = require('../models/db'); 
const { Op, literal, fn } = require('sequelize');
const Venda = require('../models/Venda');
const ItemVenda = require('../models/ItemVenda');
const Produto = require('../models/produto');
const Cliente = require('../models/Cliente');

async function calcularSaldoDevedor(clienteId, transaction) {
  const [resultado] = await sequelize.query(`
    SELECT 
        SUM(IV.quantidade * IV.preco_unitario_venda) AS saldoDevedor
    FROM Vendas V
    JOIN ItensVenda IV ON V.numero = IV.numero_venda
    WHERE V.id_cliente = :clienteId
    AND V.tipo_pagamento = 'fiado'
    /* Se você fosse implementar pagamentos, a condição seria: AND V.status_pagamento = 'pendente' */
  `, {
    replacements: { clienteId: clienteId },
    type: sequelize.QueryTypes.SELECT,
    transaction: transaction
  });

  return resultado && resultado.saldoDevedor ? parseFloat(resultado.saldoDevedor) : 0;
}


exports.registrarNovaVenda = async ({ id_funcionario, id_cliente, tipo_pagamento, itens }) => {
  const t = await sequelize.transaction();

  try {
    let valorTotal = 0;
    const produtosVendidos = [];

    for (const item of itens) {
      const produto = await Produto.findByPk(item.codigo_produto, { transaction: t });
      
      if (!produto) {
        throw { status: 404, message: `Produto com código ${item.codigo_produto} não encontrado.` };
      }

      const precoUnitarioAtual = parseFloat(produto.preco);
      valorTotal += item.quantidade * precoUnitarioAtual;
      
      produtosVendidos.push({
        codigo_produto: item.codigo_produto,
        quantidade: item.quantidade,
        preco_unitario_venda: precoUnitarioAtual
      });
    }

     if (tipo_pagamento === 'fiado') {
      if (!id_cliente) {
        throw { status: 400, message: 'Vendas fiadas exigem a seleção de um cliente.' };
      }

      const cliente = await Cliente.findByPk(id_cliente, { transaction: t });
      if (!cliente) {
        throw { status: 404, message: 'Cliente não encontrado.' };
      }

      const limiteFiado = parseFloat(cliente.limite_fiado);
      const saldoDevedorAtual = await calcularSaldoDevedor(id_cliente, t);
      const novoTotalDevedor = saldoDevedorAtual + valorTotal;
      
      if (novoTotalDevedor > limiteFiado) {
        throw { 
          status: 403, 
          message: 'Limite de fiado excedido.', 
          detalhes: { limiteFiado, saldoDevedorAtual, valorTotal, novoTotalDevedor }
        };
      }
    }
    
    const novaVenda = await Venda.create({
      id_funcionario,
      id_cliente: tipo_pagamento === 'fiado' ? id_cliente : null,
      tipo_pagamento,
      valor_total: valorTotal
    }, { transaction: t });

    const itensParaSalvar = produtosVendidos.map(item => ({
      ...item,
      numero_venda: novaVenda.numero
    }));

    await ItemVenda.bulkCreate(itensParaSalvar, { transaction: t });

    await t.commit();

    return novaVenda;

  } catch (error) {
    await t.rollback();
    throw error; 
  }
};