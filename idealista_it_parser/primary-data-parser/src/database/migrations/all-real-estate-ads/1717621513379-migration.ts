import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1717621513379 implements MigrationInterface {
  name = 'Migration1717621513379';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_video"
            ADD "cdn_link" character varying
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_image"
            ADD "cdn_link" character varying
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_image" DROP COLUMN "cdn_link"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_video" DROP COLUMN "cdn_link"
        `);
  }
}
