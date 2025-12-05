const express = require('express');
const itensController = require('../controllers/item.controller');

const router = express.Router();

router.post('/item/cadastrar', itensController.cadastrarItem);
router.get('/item/listar', itensController.listarItens);

module.exports = router;
