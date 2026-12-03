const { Table } = require('typeorm');

module.exports = class CreateSituations1764720000001 {
  async up(queryRunner) {
    await queryRunner.createTable(
      new Table({
        name: 'situations',
        columns: [
          { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
          { name: 'nameSituation', type: 'varchar', length: '255', isNullable: false },
          { name: 'createdAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
          { name: 'updatedAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' },
        ],
      }),
    );
  }

  async down(queryRunner) {
    await queryRunner.dropTable('situations');
  }
};
