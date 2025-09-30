const express = require('express');
const router = express.Router();
const ipController = require('../controllers/ipController');

// Rota para obter todos os IPs
router.get('/', ipController.getAllIps);

// Rota para cadastrar um novo IP
router.post('/', ipController.createIp);

module.exports = router;