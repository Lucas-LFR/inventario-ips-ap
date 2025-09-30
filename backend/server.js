const express = require('express');
const cors = require('cors');
const path = require('path');
const ipRoutes = require('./routes/ipRoutes');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '../frontend')));
// Rotas da API
app.use('/api/ips', ipRoutes);

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});