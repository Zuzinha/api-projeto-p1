const { AppDataSource } = require('../config/data-source');
const ProductSituation = require('../models/ProductSituation');
const PaginationService = require('../services/PaginationService');
const AppError = require('../utils/AppError');
const { parseId, requireFields } = require('../utils/validation');

const repository = () => AppDataSource.getRepository(ProductSituation);

async function findOrFail(id) {
  const item = await repository().findOneBy({ id });
  if (!item) throw new AppError('Situação de produto não encontrada.', 404);
  return item;
}

module.exports = {
  // GET /product-situations?page=1&limit=10
  async index(req, res) {
    const result = await PaginationService.paginate(repository(), req.query);
    return res.json(result);
  },

  // GET /product-situations/:id
  async show(req, res) {
    const item = await findOrFail(parseId(req.params.id));
    return res.json(item);
  },

  // POST /product-situations
  async store(req, res) {
    requireFields(req.body, ['name']);
    const item = repository().create({ name: String(req.body.name).trim() });
    await repository().save(item);
    return res.status(201).json(item);
  },

  // PUT /product-situations/:id
  async update(req, res) {
    const item = await findOrFail(parseId(req.params.id));
    requireFields(req.body, ['name']);
    item.name = String(req.body.name).trim();
    await repository().save(item);
    return res.json(item);
  },

  // DELETE /product-situations/:id
  async destroy(req, res) {
    const item = await findOrFail(parseId(req.params.id));
    await repository().remove(item);
    return res.json({ message: 'Situação de produto excluída com sucesso.' });
  },
};
