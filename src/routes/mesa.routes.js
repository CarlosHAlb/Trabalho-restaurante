const express = require('express');
const mesasController = require('../controllers/mesa.controller');

const mesasRoutes = express.Router();

mesasRoutes.post('/cadastrar/mesa', mesasController.cadastrarMesa);
mesasRoutes.get('/listar/mesas', mesasController.listarMesas);

module.exports = mesasRoutes;
