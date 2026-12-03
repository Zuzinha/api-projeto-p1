const { AppDataSource } = require('../config/data-source');
const SituationsSeeds = require('./SituationsSeeds');
const UsersSeeds = require('./UsersSeeds');
const ProductCategoriesSeeds = require('./ProductCategoriesSeeds');
const ProductSituationsSeeds = require('./ProductSituationsSeeds');
const ProductsSeeds = require('./ProductsSeeds');

// A ordem importa: tabelas referenciadas por chave estrangeira vêm primeiro
const seeds = [SituationsSeeds, UsersSeeds, ProductCategoriesSeeds, ProductSituationsSeeds, ProductsSeeds];

async function run() {
  await AppDataSource.initialize();
  try {
    for (const seed of seeds) {
      await seed(AppDataSource);
    }
    console.log('Seeds executadas com sucesso.');
  } finally {
    await AppDataSource.destroy();
  }
}

run().catch((err) => {
  console.error('Erro ao executar as seeds:', err.message);
  process.exit(1);
});
