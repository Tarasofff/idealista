import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1724331525268 implements MigrationInterface {
  name = 'Migration1724331525268';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "cdn"."token" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "token" character varying NOT NULL,
                CONSTRAINT "PK_82fae97f905930df5d62a702fc9" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_d9959ee7e17e2293893444ea37" ON "cdn"."token" ("token")
        `);
    await queryRunner.query(`
            CREATE TABLE "cdn"."proxy" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "port" integer NOT NULL,
                "host" character varying NOT NULL,
                "login" character varying NOT NULL,
                "password" character varying NOT NULL,
                CONSTRAINT "PK_581edf779fc90b8d2687c658276" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_2e53e36c9f74a104b0c3906fe8" ON "cdn"."proxy" ("port", "host")
        `);
    await queryRunner.query(`
            CREATE TABLE "cdn"."fetch_history" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "is_success" boolean NOT NULL DEFAULT false,
                "url" character varying NOT NULL,
                "headers" jsonb,
                "body" jsonb,
                CONSTRAINT "PK_b9009429125e9ae9e6bb926db78" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "cdn"."fetch_error" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "error" jsonb,
                "fetch_history_id" integer,
                CONSTRAINT "REL_ee55e6b568eb350a31c89254da" UNIQUE ("fetch_history_id"),
                CONSTRAINT "PK_a171e6a029d14690a7927f59f41" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "cdn"."cdn_ad_root_paths" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "path" character varying NOT NULL,
                "ad_id" integer NOT NULL,
                "cdn_path_hash_control_id" integer,
                CONSTRAINT "PK_9c41c4125850bb887e2d819be05" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "cdn"."cdn_ad_root_paths"."path" IS 'cdn multimedia path';
            COMMENT ON COLUMN "cdn"."cdn_ad_root_paths"."ad_id" IS 'ad id from all_real_estate_ads.real_estate_ad'
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_24d1426ce0421872004f7d9f6c" ON "cdn"."cdn_ad_root_paths" ("ad_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "cdn"."cdn_path_hash_controls" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "path" character varying NOT NULL,
                "limit" integer NOT NULL,
                "is_active" boolean NOT NULL DEFAULT true,
                CONSTRAINT "PK_64a2ace3c2d9c093706572a1c30" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_1e3e72c029dd40dc168a634c62" ON "cdn"."cdn_path_hash_controls" ("path")
        `);
    await queryRunner.query(`
            ALTER TABLE "cdn"."fetch_error"
            ADD CONSTRAINT "FK_ee55e6b568eb350a31c89254da7" FOREIGN KEY ("fetch_history_id") REFERENCES "cdn"."fetch_history"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cdn"."cdn_ad_root_paths"
            ADD CONSTRAINT "FK_97b27ec71d4e688737a91cd391d" FOREIGN KEY ("cdn_path_hash_control_id") REFERENCES "cdn"."cdn_path_hash_controls"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "cdn"."cdn_ad_root_paths" DROP CONSTRAINT "FK_97b27ec71d4e688737a91cd391d"
        `);
    await queryRunner.query(`
            ALTER TABLE "cdn"."fetch_error" DROP CONSTRAINT "FK_ee55e6b568eb350a31c89254da7"
        `);
    await queryRunner.query(`
            DROP INDEX "cdn"."IDX_1e3e72c029dd40dc168a634c62"
        `);
    await queryRunner.query(`
            DROP TABLE "cdn"."cdn_path_hash_controls"
        `);
    await queryRunner.query(`
            DROP INDEX "cdn"."IDX_24d1426ce0421872004f7d9f6c"
        `);
    await queryRunner.query(`
            DROP TABLE "cdn"."cdn_ad_root_paths"
        `);
    await queryRunner.query(`
            DROP TABLE "cdn"."fetch_error"
        `);
    await queryRunner.query(`
            DROP TABLE "cdn"."fetch_history"
        `);
    await queryRunner.query(`
            DROP INDEX "cdn"."IDX_2e53e36c9f74a104b0c3906fe8"
        `);
    await queryRunner.query(`
            DROP TABLE "cdn"."proxy"
        `);
    await queryRunner.query(`
            DROP INDEX "cdn"."IDX_d9959ee7e17e2293893444ea37"
        `);
    await queryRunner.query(`
            DROP TABLE "cdn"."token"
        `);
  }
}
