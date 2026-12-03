const ProductSituation = require('../models/ProductSituation');

module.exports = async function ProductSituationsSeeds(dataSource) {
  const repository = dataSource.getRepository(ProductSituation);
  if (await repository.count()) return console.log('product_situations: já possui dados, ignorado.');

  await repository.save([{ name: 'Disponível' }, { name: 'Indisponível' }, { name: 'Esgotado' }]);
  console.log('product_situations: dados inseridos.');
};
