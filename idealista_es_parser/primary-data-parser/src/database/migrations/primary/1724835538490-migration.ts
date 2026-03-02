import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1724835538490 implements MigrationInterface {
  name = 'Migration1724835538490';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "es_primary"."user_agent" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "agent" character varying NOT NULL,
                CONSTRAINT "PK_7851758f9943f896d2c1d3194e3" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_b6974afe2d634aacadaced24cf" ON "es_primary"."user_agent" ("agent")
        `);
    await queryRunner.query(`
            CREATE TABLE "es_primary"."request_fingerprint" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "device_identifier" character varying NOT NULL,
                "user_tracking_identifier" character varying NOT NULL,
                "expires_in" integer,
                "token" character varying,
                "api_key" character varying NOT NULL,
                "usage_limit" integer NOT NULL DEFAULT '0',
                "user_agent_id" integer,
                "proxy_id" integer,
                CONSTRAINT "PK_d47a1422f044a39b6ae5d37bbe2" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_e22a6b05e92697737d0f43d68c" ON "es_primary"."request_fingerprint" ("device_identifier")
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_834f90fc4bcaa265775ecda3d9" ON "es_primary"."request_fingerprint" ("user_tracking_identifier")
        `);
    await queryRunner.query(`
            CREATE TABLE "es_primary"."http_error_logs" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "message" character varying,
                "error" jsonb,
                "http_request_logs_id" integer,
                CONSTRAINT "REL_3cd1a39136afd09d10d23b679b" UNIQUE ("http_request_logs_id"),
                CONSTRAINT "PK_82e1c7a4367e7fc9013674be056" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "es_primary"."http_request_logs" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "url" character varying NOT NULL,
                "method" character varying NOT NULL,
                "headers" jsonb,
                "body" jsonb,
                "is_success" boolean NOT NULL DEFAULT false,
                "request_fingerprint_id" integer,
                CONSTRAINT "PK_f33d76c0bb1af4199b473141d60" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "es_primary"."worker" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "proxy_id" integer,
                CONSTRAINT "PK_dc8175fa0e34ce7a39e4ec73b94" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "es_primary"."location_processed" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "is_complete" boolean NOT NULL DEFAULT false,
                "worker_id" integer,
                "location_id" integer,
                CONSTRAINT "PK_a95104402bf8f38fc3ad4435eff" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "es_primary"."locations" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "location_code" character varying NOT NULL,
                "country_code" character varying NOT NULL,
                "is_active" boolean NOT NULL DEFAULT true,
                CONSTRAINT "PK_7cc1c9e3853b94816c094825e74" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "es_primary"."locations"."country_code" IS 'breaking normalization for debugging purposes'
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_9611b593b904262f205dff03c1" ON "es_primary"."locations" ("location_code")
        `);
    await queryRunner.query(`
            CREATE TABLE "es_primary"."http_error_types" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_46d1aa2ea2d9c4f671a567b8616" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_90d6785eb87f2628a1b9188b38" ON "es_primary"."http_error_types" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "es_primary"."http_error_limits" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "limit" integer NOT NULL,
                "proxy_id" integer,
                "http_error_types_id" integer,
                CONSTRAINT "PK_5b5c7737be481e646415d615a83" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_4544c6394263c02063dd6fb45a" ON "es_primary"."http_error_limits" ("proxy_id", "http_error_types_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "es_primary"."proxy" (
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
            CREATE UNIQUE INDEX "IDX_2e53e36c9f74a104b0c3906fe8" ON "es_primary"."proxy" ("port", "host")
        `);
    await queryRunner.query(`
            CREATE TABLE "es_primary"."search_combinations_processed" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "is_complete" boolean NOT NULL DEFAULT false,
                "property_type" character varying,
                "operation" character varying,
                "page" integer NOT NULL DEFAULT '1',
                "total_pages" integer,
                "total_count" integer,
                "items_per_page" integer,
                "location_processed_id" integer,
                CONSTRAINT "PK_5c710f9d59cb54083951369a160" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "es_primary"."search_combinations_processed"."property_type" IS 'breaking normalization for debugging purposes';
            COMMENT ON COLUMN "es_primary"."search_combinations_processed"."operation" IS 'breaking normalization for debugging purposes'
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."request_fingerprint"
            ADD CONSTRAINT "FK_8d4d677ef5668c403edd31cf477" FOREIGN KEY ("user_agent_id") REFERENCES "es_primary"."user_agent"("id") ON DELETE RESTRICT ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."request_fingerprint"
            ADD CONSTRAINT "FK_0f7695fdf00e4a2b23c2bb6be69" FOREIGN KEY ("proxy_id") REFERENCES "es_primary"."proxy"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."http_error_logs"
            ADD CONSTRAINT "FK_3cd1a39136afd09d10d23b679bb" FOREIGN KEY ("http_request_logs_id") REFERENCES "es_primary"."http_request_logs"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."http_request_logs"
            ADD CONSTRAINT "FK_902493181837abed465f738edb1" FOREIGN KEY ("request_fingerprint_id") REFERENCES "es_primary"."request_fingerprint"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."worker"
            ADD CONSTRAINT "FK_b38bcd25e380107e9d6211cbb0a" FOREIGN KEY ("proxy_id") REFERENCES "es_primary"."proxy"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."location_processed"
            ADD CONSTRAINT "FK_dc6715c9333ae7d1e46bf18deb8" FOREIGN KEY ("worker_id") REFERENCES "es_primary"."worker"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."location_processed"
            ADD CONSTRAINT "FK_1320d3f373a7f8fa00b470156af" FOREIGN KEY ("location_id") REFERENCES "es_primary"."locations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."http_error_limits"
            ADD CONSTRAINT "FK_e8db1a0eef600697325e660fad9" FOREIGN KEY ("proxy_id") REFERENCES "es_primary"."proxy"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."http_error_limits"
            ADD CONSTRAINT "FK_beb35618f46d64c737c6f3f6a6f" FOREIGN KEY ("http_error_types_id") REFERENCES "es_primary"."http_error_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."search_combinations_processed"
            ADD CONSTRAINT "FK_543fde927ac37d26f387315456e" FOREIGN KEY ("location_processed_id") REFERENCES "es_primary"."location_processed"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "es_primary"."search_combinations_processed" DROP CONSTRAINT "FK_543fde927ac37d26f387315456e"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."http_error_limits" DROP CONSTRAINT "FK_beb35618f46d64c737c6f3f6a6f"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."http_error_limits" DROP CONSTRAINT "FK_e8db1a0eef600697325e660fad9"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."location_processed" DROP CONSTRAINT "FK_1320d3f373a7f8fa00b470156af"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."location_processed" DROP CONSTRAINT "FK_dc6715c9333ae7d1e46bf18deb8"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."worker" DROP CONSTRAINT "FK_b38bcd25e380107e9d6211cbb0a"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."http_request_logs" DROP CONSTRAINT "FK_902493181837abed465f738edb1"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."http_error_logs" DROP CONSTRAINT "FK_3cd1a39136afd09d10d23b679bb"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."request_fingerprint" DROP CONSTRAINT "FK_0f7695fdf00e4a2b23c2bb6be69"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_primary"."request_fingerprint" DROP CONSTRAINT "FK_8d4d677ef5668c403edd31cf477"
        `);
    await queryRunner.query(`
            DROP TABLE "es_primary"."search_combinations_processed"
        `);
    await queryRunner.query(`
            DROP INDEX "es_primary"."IDX_2e53e36c9f74a104b0c3906fe8"
        `);
    await queryRunner.query(`
            DROP TABLE "es_primary"."proxy"
        `);
    await queryRunner.query(`
            DROP INDEX "es_primary"."IDX_4544c6394263c02063dd6fb45a"
        `);
    await queryRunner.query(`
            DROP TABLE "es_primary"."http_error_limits"
        `);
    await queryRunner.query(`
            DROP INDEX "es_primary"."IDX_90d6785eb87f2628a1b9188b38"
        `);
    await queryRunner.query(`
            DROP TABLE "es_primary"."http_error_types"
        `);
    await queryRunner.query(`
            DROP INDEX "es_primary"."IDX_9611b593b904262f205dff03c1"
        `);
    await queryRunner.query(`
            DROP TABLE "es_primary"."locations"
        `);
    await queryRunner.query(`
            DROP TABLE "es_primary"."location_processed"
        `);
    await queryRunner.query(`
            DROP TABLE "es_primary"."worker"
        `);
    await queryRunner.query(`
            DROP TABLE "es_primary"."http_request_logs"
        `);
    await queryRunner.query(`
            DROP TABLE "es_primary"."http_error_logs"
        `);
    await queryRunner.query(`
            DROP INDEX "es_primary"."IDX_834f90fc4bcaa265775ecda3d9"
        `);
    await queryRunner.query(`
            DROP INDEX "es_primary"."IDX_e22a6b05e92697737d0f43d68c"
        `);
    await queryRunner.query(`
            DROP TABLE "es_primary"."request_fingerprint"
        `);
    await queryRunner.query(`
            DROP INDEX "es_primary"."IDX_b6974afe2d634aacadaced24cf"
        `);
    await queryRunner.query(`
            DROP TABLE "es_primary"."user_agent"
        `);
  }
}
