const express = require('express');
const router = express.Router();
const VendaController = require('../controllers/VendaController');

router.post('/', VendaController.registrarVenda);

module.exports = router;