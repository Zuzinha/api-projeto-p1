const { EntitySchema } = require('typeorm');
const ProductCategory = require('../models/ProductCategory');

module.exports = new EntitySchema({
  name: 'ProductCategory',
  target: ProductCategory,
  tableName: 'product_categories',
  columns: {
    id: { type: 'int', primary: true, generated: 'increment' },
    name: { type: 'varchar', length: 255 },
    createdAt: { type: 'timestamp', precision: 0, createDate: true, default: () => 'CURRENT_TIMESTAMP' },
    updatedAt: { type: 'timestamp', precision: 0, updateDate: true, default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' },
  },
  relations: {
    products: { type: 'one-to-many', target: 'Product', inverseSide: 'productCategory' },
  },
});
