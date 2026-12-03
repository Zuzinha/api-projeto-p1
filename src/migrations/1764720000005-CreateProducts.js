const { Table } = require('typeorm');

module.exports = class CreateProducts1764720000005 {
  async up(queryRunner) {
    await queryRunner.createTable(
      new Table({
        name: 'products',
        columns: [
          { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
          { name: 'name', type: 'varchar', length: '255', isNullable: false },
          { name: 'slug', type: 'varchar', length: '255', isNullable: false },
          { name: 'description', type: 'longtext', isNullable: false },
          { name: 'price', type: 'decimal', precision: 10, scale: 2, isNullable: false },
          { name: 'productSituationId', type: 'int', isNullable: false },
          { name: 'productCategoryId', type: 'int', isNullable: false },
          { name: 'createdAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
          { name: 'updatedAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' },
        ],
        indices: [{ name: 'IDX_products_slug', columnNames: ['slug'], isUnique: true }],
        foreignKeys: [
          {
            name: 'FK_products_productSituationId',
            columnNames: ['productSituationId'],
            referencedTableName: 'product_situations',
            referencedColumnNames: ['id'],
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
          },
          {
            name: 'FK_products_productCategoryId',
            columnNames: ['productCategoryId'],
            referencedTableName: 'product_categories',
            referencedColumnNames: ['id'],
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
          },
        ],
      }),
    );
  }

  async down(queryRunner) {
    await queryRunner.dropTable('products');
  }
};
