const Product = require('../models/Product');

module.exports = async function ProductsSeeds(dataSource) {
  const repository = dataSource.getRepository(Product);
  if (await repository.count()) return console.log('products: já possui dados, ignorado.');

  await repository.save([
    {
      name: 'Notebook Gamer',
      slug: 'notebook-gamer',
      description: 'Notebook com 16GB de RAM e SSD de 512GB.',
      price: 4999.9,
      productSituationId: 1,
      productCategoryId: 1,
    },
    {
      name: 'Camiseta Básica',
      slug: 'camiseta-basica',
      description: 'Camiseta 100% algodão.',
      price: 49.9,
      productSituationId: 1,
      productCategoryId: 2,
    },
    {
      name: 'Livro Node.js',
      slug: 'livro-nodejs',
      description: 'Guia prático de desenvolvimento de APIs com Node.js.',
      price: 89.5,
      productSituationId: 3,
      productCategoryId: 3,
    },
  ]);
  console.log('products: dados inseridos.');
};
