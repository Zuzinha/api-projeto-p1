const { Router } = require('express');
const SituationsController = require('../controllers/SituationsController');
const UsersController = require('../controllers/UsersController');
const ProductCategoriesController = require('../controllers/ProductCategoriesController');
const ProductSituationsController = require('../controllers/ProductSituationsController');
const ProductsController = require('../controllers/ProductsController');

const routes = Router();

/** Registra as 5 rotas de CRUD de um recurso. */
function crud(path, controller) {
  routes.get(path, controller.index);
  routes.get(`${path}/:id`, controller.show);
  routes.post(path, controller.store);
  routes.put(`${path}/:id`, controller.update);
  routes.delete(`${path}/:id`, controller.destroy);
}

crud('/situations', SituationsController);
crud('/users', UsersController);
crud('/product-categories', ProductCategoriesController);
crud('/product-situations', ProductSituationsController);
crud('/products', ProductsController);

module.exports = routes;
