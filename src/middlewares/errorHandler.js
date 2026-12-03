const AppError = require('../utils/AppError');

// Middleware global de erros (o Express 5 encaminha erros de funções async para cá)
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  // JSON mal formado no body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON inválido no corpo da requisição.' });
  }

  // Erros do MySQL
  switch (err.code) {
    case 'ER_DUP_ENTRY':
      return res.status(409).json({ error: 'Registro duplicado.' });
    case 'ER_ROW_IS_REFERENCED_2':
      return res.status(409).json({ error: 'Registro está em uso e não pode ser excluído.' });
    case 'ER_NO_REFERENCED_ROW_2':
      return res.status(400).json({ error: 'Registro relacionado não encontrado.' });
    default:
      console.error(err);
      return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
}

module.exports = errorHandler;
