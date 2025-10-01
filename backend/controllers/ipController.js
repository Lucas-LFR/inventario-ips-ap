const db = require('../database/db');

exports.getAllIps = (req, res) => {
    const sql = 'SELECT * FROM ips';
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
};

exports.createIp = (req, res) => {
    const { ip, equipamento, modelo, localizacao, setor } = req.body;
    if (!ip || !equipamento || !modelo || !localizacao || !setor) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
    }
    const sql = 'INSERT INTO ips (ip, equipamento, modelo, localizacao, setor) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [ip, equipamento, modelo, localizacao, setor], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: 'IP cadastrado com sucesso!', id: result.insertId });
    });
};

// Futuramente, você poderia adicionar aqui funções como exports.getIpById, exports.updateIp, exports.deleteIp