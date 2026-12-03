const { AppDataSource } = require('./config/data-source');
const app = require('./app');

const PORT = Number(process.env.PORT) || 3000;

AppDataSource.initialize()
  .then(() => {
    console.log('Conexão com o banco de dados realizada com sucesso.');
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}/api`);
    });
  })
  .catch((err) => {
    console.error('Erro ao conectar com o banco de dados:', err.message);
    process.exit(1);
  });
