const express = require('express');
const router = express.Router();
const ProdutosController = require('../Controller/ProdutosController');

router.get('/', ProdutosController.getAllProdutos);

router.get('/:id', ProdutosController.getProdutosById);

router.post('/', ProdutosController.createProdutos);

router.put('/:id', ProdutosController.updateProdutos);

router.delete('/:id', ProdutosController.deleteProdutos);

module.exports = router;