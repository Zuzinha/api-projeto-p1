const AppError = require('./AppError');

/** Converte req.params.id em inteiro positivo ou lança 400. */
function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('ID inválido.', 400);
  }
  return id;
}

/** Garante que os campos informados existam e não estejam vazios. */
function requireFields(body, fields) {
  const missing = fields.filter((field) => {
    const value = body?.[field];
    return value === undefined || value === null || String(value).trim() === '';
  });
  if (missing.length) {
    throw new AppError(`Campos obrigatórios: ${missing.join(', ')}.`, 400);
  }
}

/** Gera um slug a partir de um texto: "Camiseta Azul" -> "camiseta-azul". */
function slugify(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // remove acentos
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email));
}

module.exports = { parseId, requireFields, slugify, isValidEmail };
