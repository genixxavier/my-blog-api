import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddPostSummaryAndLength1782873163022 implements MigrationInterface {
  name = 'AddPostSummaryAndLength1782873163022';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "posts" ADD "summary" text`);
    await queryRunner.query(`ALTER TABLE "posts" DROP COLUMN "coverImageUrl"`);
    await queryRunner.query(`ALTER TABLE "posts" ADD "coverImageUrl" character varying(800)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "posts" DROP COLUMN "coverImageUrl"`);
    await queryRunner.query(`ALTER TABLE "posts" ADD "coverImageUrl" character varying(100)`);
    await queryRunner.query(`ALTER TABLE "posts" DROP COLUMN "summary"`);
  }
}
