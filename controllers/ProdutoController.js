const Produto = require('../models/produto');

exports.listarProdutos = async (req, res) => {
    try {
        const produtos = await Produto.findAll();
        res.status(200).json(produtos);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao listar produtos.' });
    }
};

exports.criarProduto = async (req, res) => {
    try {
        const novoProduto = await Produto.create(req.body);
        res.status(201).json(novoProduto);
    } catch (error) {
        res.status(400).json({ error: 'Erro ao criar produto. Verifique os dados.' });
    }
};
