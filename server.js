const express = require('express');
const bodyParser = require('body-parser');
const { sequelize, testConnection } = require('./config/db');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
app.use(bodyParser.json());

testConnection();
sequelize.sync({ alter: true }).then(() => console.log('Tabelas sincronizadas!'));

app.use('/', orderRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));