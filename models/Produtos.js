const sqlite3 = require('sqlite3').verbose();
const dbPath = './infra/database.db';


function openDbConection(){
let db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE, (err)=>{
    if(err){
        console.error( 'Erro ao conectar com o banco de dados: ,', err.message);
    }
});
return db;
}

function getAllProdutos(callback){
    const db = openDbConection();
    db.all('SELECT * FROM Produtos', [],(err, rows)=>{
        db.close();
        callback(err, rows);
    });
}

function getProdutosById(id, callback){
    const db = openDbConection();
    db.get('SELECT * FROM Produtos WHERE id = ?', [id], (err, row)=>{
        db.close();
        callback(err, row);
    });
}

function createProdutos(Produtos, callback){
    const {name, Preco, estoque, categoria, local} = Produtos;
    const db = openDbConection();
    db.run("INSERT INTO Produtos (name, Preco, estoque, categoria, local) VALUES(?,?,?,?,?)", 
        [name, Preco, estoque, categoria, local], function(err){
        db.close();
        callback(err, {id: this.lastID})}
    );
};

function updateProdutos(id, Produtos, callback){
    const {name, Preco, estoque, categoria, local} = Produtos;
    const db = openDbConection();
    db.run(' UPDATE Produtos SET name = ?, Preco = ?, estoque = ?, categoria = ?, local = ? WHERE id = ?',
        [name, Preco, estoque, categoria, local, id], function(err){
            db.close();
            callback(err, {changes: this.changes});
        }
    );
}

function deleteProdutos(id, callback){
    const db = openDbConection();
    db.run('DELETE FROM Produtos WHERE id = ?', [id], function(err){
        db.close();
        callback(err, {changes:this.changes});
    });
}

module.exports = {
    getAllProdutos,
    getProdutosById,
    createProdutos,
    updateProdutos,
    deleteProdutos
}

