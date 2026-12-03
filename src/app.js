const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', routes);

// Rota inexistente
app.use((req, res) => res.status(404).json({ error: 'Rota não encontrada.' }));

// Tratamento global de erros
app.use(errorHandler);

module.exports = app;
