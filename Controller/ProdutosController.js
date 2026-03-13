const Produtos = require("../models/Produtos");

exports.getAllProdutos = (req, res) => {
  Produtos.getAllProdutos((err, Produtos) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(Produtos);
    }
  });
};

exports.getProdutosById = (req, res) => {
  Produtos.getProdutosById(req.params.id, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else if (result) {
      res.json(result);
    } else {
      res.status(404).send({ message: "Produto não encontrado" });
    }
  });
};
exports.createProdutos = (req, res) => {
  Produtos.createProdutos(req.body, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.status(201).json(result);
    }
  });
};

exports.updateProdutos = (req, res) => {
  Produtos.updateProdutos(req.params.id, req.body, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else if (result.changes) {
      res.status(200).json(result);
    } else {
      res.status(404).send({ message: "Produto não encontrado" });
    }
  });
};
exports.deleteProdutos = (req, res) => {
  Produtos.deleteProdutos(req.params.id, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else if (result.changes) {
      res.status(200).json({ message: "Produto deletado com sucesso" });
    } else {
      res.status(404).send({ message: "Produto não encontrado" });
    }
  });
};
