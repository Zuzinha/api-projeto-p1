const { Table } = require('typeorm');

module.exports = class CreateUsers1764720000002 {
  async up(queryRunner) {
    await queryRunner.createTable(
      new Table({
        name: 'users',
        columns: [
          { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
          { name: 'name', type: 'varchar', length: '255', isNullable: false },
          { name: 'email', type: 'varchar', length: '255', isNullable: false },
          { name: 'password', type: 'varchar', length: '255', isNullable: false },
          { name: 'recoverPassword', type: 'varchar', length: '255', isNullable: true },
          { name: 'situationId', type: 'int', isNullable: false },
          { name: 'createdAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
          { name: 'updatedAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' },
        ],
        indices: [{ name: 'IDX_users_email', columnNames: ['email'], isUnique: true }],
        foreignKeys: [
          {
            name: 'FK_users_situationId',
            columnNames: ['situationId'],
            referencedTableName: 'situations',
            referencedColumnNames: ['id'],
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
          },
        ],
      }),
    );
  }

  async down(queryRunner) {
    await queryRunner.dropTable('users');
  }
};
