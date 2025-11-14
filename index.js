const express = require('express');
const sequelize = require('./models/db');
const configurarAssociacoes = require('./models/Associacoes');

const vendasRoutes = require('./routes/vendas');

const app = express();
const PORT = 3000;

app.use(express.json()); 

app.use('/api/vendas', vendasRoutes);

async function iniciarServidor() {
  try {
    configurarAssociacoes(); 
    await sequelize.authenticate();
    await sequelize.sync({ alter: true }); 
    
    console.log('✅ Banco de dados e associações prontas.');
    app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}!`));

  } catch (error) {
    console.error('❌ Falha ao iniciar o sistema:', error);
  }
}

iniciarServidor();