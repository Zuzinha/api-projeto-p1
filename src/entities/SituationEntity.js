const { EntitySchema } = require('typeorm');
const Situation = require('../models/Situation');

module.exports = new EntitySchema({
  name: 'Situation',
  target: Situation,
  tableName: 'situations',
  columns: {
    id: { type: 'int', primary: true, generated: 'increment' },
    nameSituation: { type: 'varchar', length: 255 },
    createdAt: { type: 'timestamp', precision: 0, createDate: true, default: () => 'CURRENT_TIMESTAMP' },
    updatedAt: { type: 'timestamp', precision: 0, updateDate: true, default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' },
  },
  relations: {
    users: { type: 'one-to-many', target: 'User', inverseSide: 'situation' },
  },
});
