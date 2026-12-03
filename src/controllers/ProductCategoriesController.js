const { AppDataSource } = require('../config/data-source');
const ProductCategory = require('../models/ProductCategory');
const PaginationService = require('../services/PaginationService');
const AppError = require('../utils/AppError');
const { parseId, requireFields } = require('../utils/validation');

const repository = () => AppDataSource.getRepository(ProductCategory);

async function findOrFail(id) {
  const item = await repository().findOneBy({ id });
  if (!item) throw new AppError('Categoria de produto não encontrada.', 404);
  return item;
}

module.exports = {
  // GET /product-categories?page=1&limit=10
  async index(req, res) {
    const result = await PaginationService.paginate(repository(), req.query);
    return res.json(result);
  },

  // GET /product-categories/:id
  async show(req, res) {
    const item = await findOrFail(parseId(req.params.id));
    return res.json(item);
  },

  // POST /product-categories
  async store(req, res) {
    requireFields(req.body, ['name']);
    const item = repository().create({ name: String(req.body.name).trim() });
    await repository().save(item);
    return res.status(201).json(item);
  },

  // PUT /product-categories/:id
  async update(req, res) {
    const item = await findOrFail(parseId(req.params.id));
    requireFields(req.body, ['name']);
    item.name = String(req.body.name).trim();
    await repository().save(item);
    return res.json(item);
  },

  // DELETE /product-categories/:id
  async destroy(req, res) {
    const item = await findOrFail(parseId(req.params.id));
    await repository().remove(item);
    return res.json({ message: 'Categoria de produto excluída com sucesso.' });
  },
};
