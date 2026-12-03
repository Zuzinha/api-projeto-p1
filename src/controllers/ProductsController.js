const { Not } = require('typeorm');
const { AppDataSource } = require('../config/data-source');
const Product = require('../models/Product');
const ProductCategory = require('../models/ProductCategory');
const ProductSituation = require('../models/ProductSituation');
const PaginationService = require('../services/PaginationService');
const AppError = require('../utils/AppError');
const { parseId, requireFields, slugify } = require('../utils/validation');

const repository = () => AppDataSource.getRepository(Product);
const RELATIONS = { productCategory: true, productSituation: true };

async function findOrFail(id) {
  const product = await repository().findOne({ where: { id }, relations: RELATIONS });
  if (!product) throw new AppError('Produto não encontrado.', 404);
  return product;
}

async function ensureExists(Model, value, label) {
  const id = parseId(value);
  const exists = await AppDataSource.getRepository(Model).existsBy({ id });
  if (!exists) throw new AppError(`${label} informada não existe.`, 400);
  return id;
}

function parsePrice(value) {
  const price = Number(value);
  if (!Number.isFinite(price) || price < 0) {
    throw new AppError('Preço inválido.', 400);
  }
  return Math.round(price * 100) / 100;
}

async function buildUniqueSlug(value, ignoreId = null) {
  const slug = slugify(value);
  if (!slug) throw new AppError('Slug inválido.', 400);
  const where = ignoreId ? { slug, id: Not(ignoreId) } : { slug };
  if (await repository().existsBy(where)) {
    throw new AppError('Já existe um produto com este slug.', 409);
  }
  return slug;
}

module.exports = {
  // GET /products?page=1&limit=10
  async index(req, res) {
    const result = await PaginationService.paginate(repository(), req.query, { relations: RELATIONS });
    return res.json(result);
  },

  // GET /products/:id
  async show(req, res) {
    const product = await findOrFail(parseId(req.params.id));
    return res.json(product);
  },

  // POST /products  (slug é opcional: se não enviado, é gerado a partir do nome)
  async store(req, res) {
    requireFields(req.body, ['name', 'description', 'price', 'productSituationId', 'productCategoryId']);
    const { name, slug, description, price, productSituationId, productCategoryId } = req.body;

    const product = repository().create({
      name: String(name).trim(),
      slug: await buildUniqueSlug(slug || name),
      description: String(description),
      price: parsePrice(price),
      productSituationId: await ensureExists(ProductSituation, productSituationId, 'Situação de produto'),
      productCategoryId: await ensureExists(ProductCategory, productCategoryId, 'Categoria de produto'),
    });
    await repository().save(product);

    return res.status(201).json(await findOrFail(product.id));
  },

  // PUT /products/:id  (atualização parcial: envie apenas os campos que deseja alterar)
  async update(req, res) {
    const id = parseId(req.params.id);
    const product = await findOrFail(id);
    const { name, slug, description, price, productSituationId, productCategoryId } = req.body ?? {};

    if (name !== undefined) {
      requireFields(req.body, ['name']);
      product.name = String(name).trim();
    }
    if (slug !== undefined) product.slug = await buildUniqueSlug(slug, id);
    if (description !== undefined) {
      requireFields(req.body, ['description']);
      product.description = String(description);
    }
    if (price !== undefined) product.price = parsePrice(price);
    if (productSituationId !== undefined) {
      product.productSituationId = await ensureExists(ProductSituation, productSituationId, 'Situação de produto');
      delete product.productSituation;
    }
    if (productCategoryId !== undefined) {
      product.productCategoryId = await ensureExists(ProductCategory, productCategoryId, 'Categoria de produto');
      delete product.productCategory;
    }

    await repository().save(product);
    return res.json(await findOrFail(id));
  },

  // DELETE /products/:id
  async destroy(req, res) {
    const product = await findOrFail(parseId(req.params.id));
    await repository().remove(product);
    return res.json({ message: 'Produto excluído com sucesso.' });
  },
};
