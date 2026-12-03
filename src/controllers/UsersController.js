const bcrypt = require('bcryptjs');
const { AppDataSource } = require('../config/data-source');
const User = require('../models/User');
const Situation = require('../models/Situation');
const PaginationService = require('../services/PaginationService');
const AppError = require('../utils/AppError');
const { parseId, requireFields, isValidEmail } = require('../utils/validation');

const repository = () => AppDataSource.getRepository(User);
const RELATIONS = { situation: true };

async function findOrFail(id) {
  const user = await repository().findOne({ where: { id }, relations: RELATIONS });
  if (!user) throw new AppError('Usuário não encontrado.', 404);
  return user;
}

async function ensureSituationExists(situationId) {
  const id = parseId(situationId);
  const exists = await AppDataSource.getRepository(Situation).existsBy({ id });
  if (!exists) throw new AppError('Situação informada não existe.', 400);
  return id;
}

async function ensureEmailAvailable(email, ignoreId = null) {
  if (!isValidEmail(email)) throw new AppError('E-mail inválido.', 400);
  const existing = await repository().findOneBy({ email });
  if (existing && existing.id !== ignoreId) {
    throw new AppError('Este e-mail já está cadastrado.', 409);
  }
}

function validatePassword(password) {
  if (String(password).length < 6) {
    throw new AppError('A senha deve ter no mínimo 6 caracteres.', 400);
  }
}

module.exports = {
  // GET /users?page=1&limit=10
  async index(req, res) {
    const result = await PaginationService.paginate(repository(), req.query, { relations: RELATIONS });
    return res.json(result);
  },

  // GET /users/:id
  async show(req, res) {
    const user = await findOrFail(parseId(req.params.id));
    return res.json(user);
  },

  // POST /users
  async store(req, res) {
    requireFields(req.body, ['name', 'email', 'password', 'situationId']);
    const { name, email, password, situationId } = req.body;

    const normalizedEmail = String(email).trim().toLowerCase();
    await ensureEmailAvailable(normalizedEmail);
    validatePassword(password);

    const user = repository().create({
      name: String(name).trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(String(password), 10),
      situationId: await ensureSituationExists(situationId),
    });
    await repository().save(user);

    return res.status(201).json(await findOrFail(user.id));
  },

  // PUT /users/:id  (atualização parcial: envie apenas os campos que deseja alterar)
  async update(req, res) {
    const id = parseId(req.params.id);
    const user = await findOrFail(id);
    const { name, email, password, situationId } = req.body ?? {};

    if (name !== undefined) {
      requireFields(req.body, ['name']);
      user.name = String(name).trim();
    }
    if (email !== undefined) {
      const normalizedEmail = String(email).trim().toLowerCase();
      await ensureEmailAvailable(normalizedEmail, id);
      user.email = normalizedEmail;
    }
    if (password !== undefined) {
      validatePassword(password);
      user.password = await bcrypt.hash(String(password), 10);
    }
    if (situationId !== undefined) {
      user.situationId = await ensureSituationExists(situationId);
      delete user.situation; // evita que a relação antiga sobrescreva o novo situationId
    }

    await repository().save(user);
    return res.json(await findOrFail(id));
  },

  // DELETE /users/:id
  async destroy(req, res) {
    const user = await findOrFail(parseId(req.params.id));
    await repository().remove(user);
    return res.json({ message: 'Usuário excluído com sucesso.' });
  },
};
