const ProductCategory = require('../models/ProductCategory');

module.exports = async function ProductCategoriesSeeds(dataSource) {
  const repository = dataSource.getRepository(ProductCategory);
  if (await repository.count()) return console.log('product_categories: já possui dados, ignorado.');

  await repository.save([{ name: 'Eletrônicos' }, { name: 'Roupas' }, { name: 'Livros' }]);
  console.log('product_categories: dados inseridos.');
};
