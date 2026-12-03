require('reflect-metadata');
require('dotenv').config({ quiet: true });

const path = require('path');
const { DataSource } = require('typeorm');

const SituationEntity = require('../entities/SituationEntity');
const UserEntity = require('../entities/UserEntity');
const ProductCategoryEntity = require('../entities/ProductCategoryEntity');
const ProductSituationEntity = require('../entities/ProductSituationEntity');
const ProductEntity = require('../entities/ProductEntity');

// Caminho das migrations com "/" (o glob do TypeORM não aceita "\" do Windows)
const migrationsPath = path.join(__dirname, '..', 'migrations', '*.js').replace(/\\/g, '/');

const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  synchronize: false, // a estrutura do banco é controlada pelas migrations
  logging: false,
  entities: [
    SituationEntity,
    UserEntity,
    ProductCategoryEntity,
    ProductSituationEntity,
    ProductEntity,
  ],
  migrations: [migrationsPath],
  migrationsTableName: 'migrations',
});

module.exports = { AppDataSource };
