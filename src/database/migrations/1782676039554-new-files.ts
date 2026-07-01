import { MigrationInterface, QueryRunner } from 'typeorm';

export class NewFiles1782676039554 implements MigrationInterface {
  name = 'NewFiles1782676039554';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "categories" ADD "cover_image" character varying(800)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "categories" DROP COLUMN "cover_image"`);
  }
}
