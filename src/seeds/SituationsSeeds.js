const Situation = require('../models/Situation');

module.exports = async function SituationsSeeds(dataSource) {
  const repository = dataSource.getRepository(Situation);
  if (await repository.count()) return console.log('situations: já possui dados, ignorado.');

  await repository.save([
    { nameSituation: 'Ativo' },
    { nameSituation: 'Inativo' },
    { nameSituation: 'Aguardando confirmação' },
  ]);
  console.log('situations: dados inseridos.');
};
