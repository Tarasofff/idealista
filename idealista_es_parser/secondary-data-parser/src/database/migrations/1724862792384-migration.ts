import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1724862792384 implements MigrationInterface {
  name = 'Migration1724862792384';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "es_secondary"."user_agent" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "agent" character varying NOT NULL,
                CONSTRAINT "PK_7851758f9943f896d2c1d3194e3" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_b6974afe2d634aacadaced24cf" ON "es_secondary"."user_agent" ("agent")
        `);
    await queryRunner.query(`
            CREATE TABLE "es_secondary"."request_fingerprint" (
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
            CREATE UNIQUE INDEX "IDX_e22a6b05e92697737d0f43d68c" ON "es_secondary"."request_fingerprint" ("device_identifier")
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_834f90fc4bcaa265775ecda3d9" ON "es_secondary"."request_fingerprint" ("user_tracking_identifier")
        `);
    await queryRunner.query(`
            CREATE TABLE "es_secondary"."worker" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "proxy_id" integer,
                CONSTRAINT "PK_dc8175fa0e34ce7a39e4ec73b94" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "es_secondary"."http_error_types" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_46d1aa2ea2d9c4f671a567b8616" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_90d6785eb87f2628a1b9188b38" ON "es_secondary"."http_error_types" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "es_secondary"."http_error_limits" (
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
            CREATE UNIQUE INDEX "IDX_4544c6394263c02063dd6fb45a" ON "es_secondary"."http_error_limits" ("proxy_id", "http_error_types_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "es_secondary"."proxy" (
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
            CREATE UNIQUE INDEX "IDX_2e53e36c9f74a104b0c3906fe8" ON "es_secondary"."proxy" ("port", "host")
        `);
    await queryRunner.query(`
            CREATE TABLE "es_secondary"."ads_processed" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "real_estate_ad_id" integer,
                "worker_id" integer,
                CONSTRAINT "PK_1a11515b147247188725ccb6b15" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "es_secondary"."http_request_logs" (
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
            CREATE TABLE "es_secondary"."http_error_logs" (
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
            ALTER TABLE "es_secondary"."request_fingerprint"
            ADD CONSTRAINT "FK_8d4d677ef5668c403edd31cf477" FOREIGN KEY ("user_agent_id") REFERENCES "es_secondary"."user_agent"("id") ON DELETE RESTRICT ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."request_fingerprint"
            ADD CONSTRAINT "FK_0f7695fdf00e4a2b23c2bb6be69" FOREIGN KEY ("proxy_id") REFERENCES "es_secondary"."proxy"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."worker"
            ADD CONSTRAINT "FK_b38bcd25e380107e9d6211cbb0a" FOREIGN KEY ("proxy_id") REFERENCES "es_secondary"."proxy"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."http_error_limits"
            ADD CONSTRAINT "FK_e8db1a0eef600697325e660fad9" FOREIGN KEY ("proxy_id") REFERENCES "es_secondary"."proxy"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."http_error_limits"
            ADD CONSTRAINT "FK_beb35618f46d64c737c6f3f6a6f" FOREIGN KEY ("http_error_types_id") REFERENCES "es_secondary"."http_error_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."ads_processed"
            ADD CONSTRAINT "FK_ec3d3715ae32dde771a11cc8e5a" FOREIGN KEY ("worker_id") REFERENCES "es_secondary"."worker"("id") ON DELETE
            SET NULL ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."http_request_logs"
            ADD CONSTRAINT "FK_902493181837abed465f738edb1" FOREIGN KEY ("request_fingerprint_id") REFERENCES "es_secondary"."request_fingerprint"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."http_error_logs"
            ADD CONSTRAINT "FK_3cd1a39136afd09d10d23b679bb" FOREIGN KEY ("http_request_logs_id") REFERENCES "es_secondary"."http_request_logs"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."http_error_logs" DROP CONSTRAINT "FK_3cd1a39136afd09d10d23b679bb"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."http_request_logs" DROP CONSTRAINT "FK_902493181837abed465f738edb1"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."ads_processed" DROP CONSTRAINT "FK_ec3d3715ae32dde771a11cc8e5a"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."http_error_limits" DROP CONSTRAINT "FK_beb35618f46d64c737c6f3f6a6f"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."http_error_limits" DROP CONSTRAINT "FK_e8db1a0eef600697325e660fad9"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."worker" DROP CONSTRAINT "FK_b38bcd25e380107e9d6211cbb0a"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."request_fingerprint" DROP CONSTRAINT "FK_0f7695fdf00e4a2b23c2bb6be69"
        `);
    await queryRunner.query(`
            ALTER TABLE "es_secondary"."request_fingerprint" DROP CONSTRAINT "FK_8d4d677ef5668c403edd31cf477"
        `);
    await queryRunner.query(`
            DROP TABLE "es_secondary"."http_error_logs"
        `);
    await queryRunner.query(`
            DROP TABLE "es_secondary"."http_request_logs"
        `);
    await queryRunner.query(`
            DROP TABLE "es_secondary"."ads_processed"
        `);
    await queryRunner.query(`
            DROP INDEX "es_secondary"."IDX_2e53e36c9f74a104b0c3906fe8"
        `);
    await queryRunner.query(`
            DROP TABLE "es_secondary"."proxy"
        `);
    await queryRunner.query(`
            DROP INDEX "es_secondary"."IDX_4544c6394263c02063dd6fb45a"
        `);
    await queryRunner.query(`
            DROP TABLE "es_secondary"."http_error_limits"
        `);
    await queryRunner.query(`
            DROP INDEX "es_secondary"."IDX_90d6785eb87f2628a1b9188b38"
        `);
    await queryRunner.query(`
            DROP TABLE "es_secondary"."http_error_types"
        `);
    await queryRunner.query(`
            DROP TABLE "es_secondary"."worker"
        `);
    await queryRunner.query(`
            DROP INDEX "es_secondary"."IDX_834f90fc4bcaa265775ecda3d9"
        `);
    await queryRunner.query(`
            DROP INDEX "es_secondary"."IDX_e22a6b05e92697737d0f43d68c"
        `);
    await queryRunner.query(`
            DROP TABLE "es_secondary"."request_fingerprint"
        `);
    await queryRunner.query(`
            DROP INDEX "es_secondary"."IDX_b6974afe2d634aacadaced24cf"
        `);
    await queryRunner.query(`
            DROP TABLE "es_secondary"."user_agent"
        `);
  }
}
