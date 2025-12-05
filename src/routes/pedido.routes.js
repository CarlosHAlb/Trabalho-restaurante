const express = require('express');
const pedidosController = require('../controllers/pedido.controller');

const pedidosRoutes = express.Router();

pedidosRoutes.post('/cadastrar/pedido/mesa', pedidosController.criarPedido);
pedidosRoutes.get('/listar/mesa/:id', pedidosController.listarPedidosMesa);
pedidosRoutes.get('/total/mesa/:id', pedidosController.totalMesa);
pedidosRoutes.get('/relatorio/maispedidos', pedidosController.itensMaisPedidos);
pedidosRoutes.get('/relatorio/totalvendido', pedidosController.totalVendidoPorItem);

module.exports = pedidosRoutes;
