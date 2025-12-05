const express = require('express');
const pedidoItensController = require('../controllers/pedidoitem.controller');

const pedidoItensRoutes = express.Router();

pedidoItensRoutes.post('/cadastrar/pedido/item', pedidoItensController.adicionarItemPedido);

module.exports = pedidoItensRoutes;
