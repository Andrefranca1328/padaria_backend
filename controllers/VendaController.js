const VendaService = require('../services/VendaService');

exports.registrarVenda = async (req, res) => {
  try {
    const { id_funcionario, id_cliente, tipo_pagamento, itens } = req.body;

    const vendaRegistrada = await VendaService.registrarNovaVenda({
      id_funcionario,
      id_cliente,
      tipo_pagamento,
      itens
    });

    res.status(201).json({ 
      message: 'Venda registrada com sucesso!', 
      venda: vendaRegistrada 
    });

  } catch (error) {
    const status = error.status || 500;
    const response = { 
        error: error.message || 'Erro interno do servidor.', 
    };

    if (error.detalhes) {
        response.detalhes = error.detalhes;
    }
    
    console.error('Erro ao processar venda:', error);
    res.status(status).json(response);
  }
};