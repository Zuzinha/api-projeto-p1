const { EntitySchema } = require('typeorm');
const User = require('../models/User');

module.exports = new EntitySchema({
  name: 'User',
  target: User,
  tableName: 'users',
  columns: {
    id: { type: 'int', primary: true, generated: 'increment' },
    name: { type: 'varchar', length: 255 },
    email: { type: 'varchar', length: 255 },
    // select: false -> senha nunca é retornada nas consultas
    password: { type: 'varchar', length: 255, select: false },
    recoverPassword: { type: 'varchar', length: 255, nullable: true, default: null, select: false },
    situationId: { type: 'int' },
    createdAt: { type: 'timestamp', precision: 0, createDate: true, default: () => 'CURRENT_TIMESTAMP' },
    updatedAt: { type: 'timestamp', precision: 0, updateDate: true, default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' },
  },
  indices: [{ name: 'IDX_users_email', columns: ['email'], unique: true }],
  relations: {
    situation: {
      type: 'many-to-one',
      target: 'Situation',
      inverseSide: 'users',
      joinColumn: { name: 'situationId', foreignKeyConstraintName: 'FK_users_situationId' },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    },
  },
});
