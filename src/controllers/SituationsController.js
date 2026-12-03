const { AppDataSource } = require('../config/data-source');
const Situation = require('../models/Situation');
const PaginationService = require('../services/PaginationService');
const AppError = require('../utils/AppError');
const { parseId, requireFields } = require('../utils/validation');

const repository = () => AppDataSource.getRepository(Situation);

async function findOrFail(id) {
  const item = await repository().findOneBy({ id });
  if (!item) throw new AppError('Situação não encontrada.', 404);
  return item;
}

module.exports = {
  // GET /situations?page=1&limit=10
  async index(req, res) {
    const result = await PaginationService.paginate(repository(), req.query);
    return res.json(result);
  },

  // GET /situations/:id
  async show(req, res) {
    const item = await findOrFail(parseId(req.params.id));
    return res.json(item);
  },

  // POST /situations
  async store(req, res) {
    requireFields(req.body, ['nameSituation']);
    const item = repository().create({ nameSituation: String(req.body.nameSituation).trim() });
    await repository().save(item);
    return res.status(201).json(item);
  },

  // PUT /situations/:id
  async update(req, res) {
    const item = await findOrFail(parseId(req.params.id));
    requireFields(req.body, ['nameSituation']);
    item.nameSituation = String(req.body.nameSituation).trim();
    await repository().save(item);
    return res.json(item);
  },

  // DELETE /situations/:id
  async destroy(req, res) {
    const item = await findOrFail(parseId(req.params.id));
    await repository().remove(item);
    return res.json({ message: 'Situação excluída com sucesso.' });
  },
};
