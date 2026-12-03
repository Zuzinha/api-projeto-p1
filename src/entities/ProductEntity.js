const { EntitySchema } = require('typeorm');
const Product = require('../models/Product');

// O MySQL devolve DECIMAL como string; converte para number na leitura
const decimalTransformer = {
  to: (value) => value,
  from: (value) => (value === null || value === undefined ? value : Number(value)),
};

module.exports = new EntitySchema({
  name: 'Product',
  target: Product,
  tableName: 'products',
  columns: {
    id: { type: 'int', primary: true, generated: 'increment' },
    name: { type: 'varchar', length: 255 },
    slug: { type: 'varchar', length: 255 },
    description: { type: 'longtext' },
    price: { type: 'decimal', precision: 10, scale: 2, transformer: decimalTransformer },
    productSituationId: { type: 'int' },
    productCategoryId: { type: 'int' },
    createdAt: { type: 'timestamp', precision: 0, createDate: true, default: () => 'CURRENT_TIMESTAMP' },
    updatedAt: { type: 'timestamp', precision: 0, updateDate: true, default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' },
  },
  indices: [{ name: 'IDX_products_slug', columns: ['slug'], unique: true }],
  relations: {
    productSituation: {
      type: 'many-to-one',
      target: 'ProductSituation',
      inverseSide: 'products',
      joinColumn: { name: 'productSituationId', foreignKeyConstraintName: 'FK_products_productSituationId' },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    },
    productCategory: {
      type: 'many-to-one',
      target: 'ProductCategory',
      inverseSide: 'products',
      joinColumn: { name: 'productCategoryId', foreignKeyConstraintName: 'FK_products_productCategoryId' },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    },
  },
});
