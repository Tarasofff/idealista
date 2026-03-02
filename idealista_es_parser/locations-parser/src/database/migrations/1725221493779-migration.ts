import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1725221493779 implements MigrationInterface {
  name = 'Migration1725221493779';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "locations"."search_combinations_processed" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "prefix" character varying NOT NULL,
                "is_complete" boolean NOT NULL DEFAULT false,
                "work_logs_id" integer,
                CONSTRAINT "PK_5c710f9d59cb54083951369a160" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_b85f01ed087aa2f444d0acbd33" ON "locations"."search_combinations_processed" ("prefix", "work_logs_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "locations"."work_logs" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "date" character varying NOT NULL,
                "is_success" boolean NOT NULL DEFAULT false,
                "work_run_id" integer,
                CONSTRAINT "PK_f4f3234af57451baa20576887be" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "locations"."work_run" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "hour" integer NOT NULL,
                CONSTRAINT "PK_07ad37a0d3a3ddfe2cf522af0de" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "locations"."user_agent" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "agent" character varying NOT NULL,
                CONSTRAINT "PK_7851758f9943f896d2c1d3194e3" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_b6974afe2d634aacadaced24cf" ON "locations"."user_agent" ("agent")
        `);
    await queryRunner.query(`
            CREATE TABLE "locations"."http_error_types" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_46d1aa2ea2d9c4f671a567b8616" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_90d6785eb87f2628a1b9188b38" ON "locations"."http_error_types" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "locations"."http_error_limits" (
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
            CREATE UNIQUE INDEX "IDX_4544c6394263c02063dd6fb45a" ON "locations"."http_error_limits" ("proxy_id", "http_error_types_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "locations"."proxy" (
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
            CREATE UNIQUE INDEX "IDX_2e53e36c9f74a104b0c3906fe8" ON "locations"."proxy" ("port", "host")
        `);
    await queryRunner.query(`
            CREATE TABLE "locations"."http_request_logs" (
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
            CREATE TABLE "locations"."http_error_logs" (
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
            CREATE TABLE "locations"."request_fingerprint" (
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
            CREATE UNIQUE INDEX "IDX_e22a6b05e92697737d0f43d68c" ON "locations"."request_fingerprint" ("device_identifier")
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_834f90fc4bcaa265775ecda3d9" ON "locations"."request_fingerprint" ("user_tracking_identifier")
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."search_combinations_processed"
            ADD CONSTRAINT "FK_dd9c15934f332d1b63b6f7dba98" FOREIGN KEY ("work_logs_id") REFERENCES "locations"."work_logs"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."work_logs"
            ADD CONSTRAINT "FK_a9beaa90c8860e6f4378d409f20" FOREIGN KEY ("work_run_id") REFERENCES "locations"."work_run"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."http_error_limits"
            ADD CONSTRAINT "FK_e8db1a0eef600697325e660fad9" FOREIGN KEY ("proxy_id") REFERENCES "locations"."proxy"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."http_error_limits"
            ADD CONSTRAINT "FK_beb35618f46d64c737c6f3f6a6f" FOREIGN KEY ("http_error_types_id") REFERENCES "locations"."http_error_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."http_request_logs"
            ADD CONSTRAINT "FK_902493181837abed465f738edb1" FOREIGN KEY ("request_fingerprint_id") REFERENCES "locations"."request_fingerprint"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."http_error_logs"
            ADD CONSTRAINT "FK_3cd1a39136afd09d10d23b679bb" FOREIGN KEY ("http_request_logs_id") REFERENCES "locations"."http_request_logs"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."request_fingerprint"
            ADD CONSTRAINT "FK_8d4d677ef5668c403edd31cf477" FOREIGN KEY ("user_agent_id") REFERENCES "locations"."user_agent"("id") ON DELETE RESTRICT ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."request_fingerprint"
            ADD CONSTRAINT "FK_0f7695fdf00e4a2b23c2bb6be69" FOREIGN KEY ("proxy_id") REFERENCES "locations"."proxy"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "locations"."request_fingerprint" DROP CONSTRAINT "FK_0f7695fdf00e4a2b23c2bb6be69"
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."request_fingerprint" DROP CONSTRAINT "FK_8d4d677ef5668c403edd31cf477"
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."http_error_logs" DROP CONSTRAINT "FK_3cd1a39136afd09d10d23b679bb"
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."http_request_logs" DROP CONSTRAINT "FK_902493181837abed465f738edb1"
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."http_error_limits" DROP CONSTRAINT "FK_beb35618f46d64c737c6f3f6a6f"
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."http_error_limits" DROP CONSTRAINT "FK_e8db1a0eef600697325e660fad9"
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."work_logs" DROP CONSTRAINT "FK_a9beaa90c8860e6f4378d409f20"
        `);
    await queryRunner.query(`
            ALTER TABLE "locations"."search_combinations_processed" DROP CONSTRAINT "FK_dd9c15934f332d1b63b6f7dba98"
        `);
    await queryRunner.query(`
            DROP INDEX "locations"."IDX_834f90fc4bcaa265775ecda3d9"
        `);
    await queryRunner.query(`
            DROP INDEX "locations"."IDX_e22a6b05e92697737d0f43d68c"
        `);
    await queryRunner.query(`
            DROP TABLE "locations"."request_fingerprint"
        `);
    await queryRunner.query(`
            DROP TABLE "locations"."http_error_logs"
        `);
    await queryRunner.query(`
            DROP TABLE "locations"."http_request_logs"
        `);
    await queryRunner.query(`
            DROP INDEX "locations"."IDX_2e53e36c9f74a104b0c3906fe8"
        `);
    await queryRunner.query(`
            DROP TABLE "locations"."proxy"
        `);
    await queryRunner.query(`
            DROP INDEX "locations"."IDX_4544c6394263c02063dd6fb45a"
        `);
    await queryRunner.query(`
            DROP TABLE "locations"."http_error_limits"
        `);
    await queryRunner.query(`
            DROP INDEX "locations"."IDX_90d6785eb87f2628a1b9188b38"
        `);
    await queryRunner.query(`
            DROP TABLE "locations"."http_error_types"
        `);
    await queryRunner.query(`
            DROP INDEX "locations"."IDX_b6974afe2d634aacadaced24cf"
        `);
    await queryRunner.query(`
            DROP TABLE "locations"."user_agent"
        `);
    await queryRunner.query(`
            DROP TABLE "locations"."work_run"
        `);
    await queryRunner.query(`
            DROP TABLE "locations"."work_logs"
        `);
    await queryRunner.query(`
            DROP INDEX "locations"."IDX_b85f01ed087aa2f444d0acbd33"
        `);
    await queryRunner.query(`
            DROP TABLE "locations"."search_combinations_processed"
        `);
  }
}
