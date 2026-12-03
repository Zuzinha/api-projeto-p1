const bcrypt = require('bcryptjs');
const User = require('../models/User');

module.exports = async function UsersSeeds(dataSource) {
  const repository = dataSource.getRepository(User);
  if (await repository.count()) return console.log('users: já possui dados, ignorado.');

  const password = await bcrypt.hash('123456', 10);
  await repository.save([
    { name: 'Administrador', email: 'admin@email.com', password, situationId: 1 },
    { name: 'Maria Silva', email: 'maria@email.com', password, situationId: 1 },
    { name: 'João Souza', email: 'joao@email.com', password, situationId: 2 },
  ]);
  console.log('users: dados inseridos (senha padrão: 123456).');
};
