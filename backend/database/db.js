//importação de pacotes
const mysql = require('mysql2');
// Conexão com o banco de dados
const db = mysql.createConnection({
    host: 'localhost',
    user: 'admin',
    password: 'admin',
    database: 'inventario_ips'
});

db.connect(err => {
    if (err) {
        console.error('Erro ao conectar ao MySQL:', err);
        return;
    }
    console.log('Conectado ao banco de dados MySQL.');
});

module.exports = db;