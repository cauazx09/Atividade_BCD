const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const ProdutosRoutes = require('./Routes/ProdutosRoutes');

app.use('/Produtos', ProdutosRoutes);

app.listen(port,() => {
    console.log(`Servidor rodando em http://localhost:${port}/Produtos`);
})