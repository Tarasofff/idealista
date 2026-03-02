import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1724790742994 implements MigrationInterface {
  name = 'Migration1724790742994';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_3288ed57e8e2ac1182dfe515fb"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_contacts"
            ALTER COLUMN "name"
            SET DEFAULT 'unknown'
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_contacts"
            ALTER COLUMN "phone"
            SET NOT NULL
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_contacts"
            ALTER COLUMN "phone"
            SET DEFAULT 'unknown'
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_3288ed57e8e2ac1182dfe515fb" ON "all_real_estate_ads"."seller_contacts" ("name", "phone", "seller_id")
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_3288ed57e8e2ac1182dfe515fb"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_contacts"
            ALTER COLUMN "phone" DROP DEFAULT
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_contacts"
            ALTER COLUMN "phone" DROP NOT NULL
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_contacts"
            ALTER COLUMN "name" DROP DEFAULT
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_3288ed57e8e2ac1182dfe515fb" ON "all_real_estate_ads"."seller_contacts" ("name", "phone", "seller_id")
        `);
  }
}
