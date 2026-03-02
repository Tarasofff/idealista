import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1715267301059 implements MigrationInterface {
  name = 'Migration1715267301059';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_operation_types" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "type" character varying NOT NULL,
                CONSTRAINT "PK_1911f1be13d3fd9e73625b0ddb8" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_40ce9ae00df18fa32026b8185a" ON "all_real_estate_ads"."real_estate_operation_types" ("type")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."countries" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                "code" character varying NOT NULL,
                CONSTRAINT "PK_b2d7006793e8697ab3ae2deff18" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_8c5497bbb1da6e2e954cd9edcb" ON "all_real_estate_ads"."countries" ("name", "code")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_types" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "type" character varying NOT NULL,
                CONSTRAINT "PK_67ec95cb9ff3b8361323ca08f7c" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_80d47f3ce4d4d6637ad5ded059" ON "all_real_estate_ads"."real_estate_types" ("type")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_ad_promotion_types" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "type" character varying NOT NULL,
                CONSTRAINT "PK_60b44bb80882d6c5e45196177d0" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_d234208be065fe42d434c3bfe4" ON "all_real_estate_ads"."real_estate_ad_promotion_types" ("type")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_ad" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "code" character varying NOT NULL,
                "description" character varying,
                "url" character varying,
                "room_count" character varying,
                "bath_count" character varying,
                "promo_name" character varying,
                "floor" character varying,
                "isAuction" boolean NOT NULL DEFAULT false,
                "updated" boolean NOT NULL DEFAULT false,
                "premise_area" character varying,
                "is_active" boolean NOT NULL DEFAULT true,
                "plot_of_land_area" character varying,
                "premise_living_area" character varying,
                "deep_link" character varying,
                "address" character varying,
                "seller_contact_id" integer,
                "real_estate_ad_state_id" integer,
                "real_estate_extended_type_id" integer,
                "real_estate_type_id" integer,
                "real_estate_detailed_type_id" integer,
                "district_id" integer,
                "neighborhood_id" integer,
                "municipality_id" integer,
                "real_estate_operation_type_id" integer,
                "real_estate_status_id" integer,
                "real_estate_housing_furniture_id" integer,
                "real_estate_home_type_id" integer,
                "real_estate_ad_promotion_id" integer,
                "real_estate_ad_promotion_type_id" integer,
                "locations_codes_id" integer,
                CONSTRAINT "PK_63e152fe3e8e43d7621729dc0aa" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."code" IS 'unique identifier of the ad on the site';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."description" IS 'ad description';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."url" IS 'link to view';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."room_count" IS 'number of rooms';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."bath_count" IS 'number of bathrooms';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."promo_name" IS 'promo name';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."floor" IS 'floor on which the premise is located';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."isAuction" IS 'Is the ad an auction';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."updated" IS 'is the secondary data updated';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."premise_area" IS 'premise area';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."plot_of_land_area" IS 'plot of land area ';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."premise_living_area" IS 'living area';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."deep_link" IS 'link to ad on agency site';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad"."address" IS 'real estate address'
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_90efe7e8873c3ad8250f54a02b" ON "all_real_estate_ads"."real_estate_ad" ("code")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."seller_details" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "corporate_phrase" character varying,
                "corporate_video_url" character varying,
                "agency_url" character varying,
                "license_code" character varying,
                "main_image_url" character varying,
                "main_trademark_url" character varying,
                "agency_logo" character varying,
                "external_reference" character varying,
                "commercial_data_code" character varying,
                "active_since_year" character varying,
                "is_bank" boolean NOT NULL DEFAULT false,
                "professional" boolean NOT NULL DEFAULT false,
                "seller_id" integer,
                "real_estate_type_id" integer,
                "real_estate_operation_type_id" integer,
                CONSTRAINT "REL_568d578471aea53a6b05fb06b9" UNIQUE ("seller_id"),
                CONSTRAINT "PK_8f963dff50d481ce4657e3800a2" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."seller_address" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "street_name" character varying,
                "street_number" character varying,
                "location_name" character varying,
                "postal_code" character varying,
                "seller_id" integer,
                CONSTRAINT "REL_977c68add9c856eb9d96db99d1" UNIQUE ("seller_id"),
                CONSTRAINT "PK_728d1444eb5f428f2e08d51c1d2" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."seller" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "commercial_name" character varying,
                "code" character varying NOT NULL,
                "updated" boolean NOT NULL DEFAULT false,
                "seller_type_id" integer,
                CONSTRAINT "PK_36445a9c6e794945a4a4a8d3c9d" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "all_real_estate_ads"."seller"."commercial_name" IS 'seller commercial name';
            COMMENT ON COLUMN "all_real_estate_ads"."seller"."code" IS 'unique identifier of the seller on the site';
            COMMENT ON COLUMN "all_real_estate_ads"."seller"."updated" IS 'is the secondary data updated'
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_1aec194684d550bbeb4864624d" ON "all_real_estate_ads"."seller" ("code")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_image_tags" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "tag" character varying NOT NULL,
                CONSTRAINT "PK_bcdb0673e57ba5d21297a1aa5e0" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_52e148cc4df0eeab90b45e4901" ON "all_real_estate_ads"."real_estate_image_tags" ("tag")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_virtual_3d_tour_types" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "type" character varying NOT NULL,
                CONSTRAINT "PK_b1b872aaa8b1596a93a57183d16" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_ecd9e8235f5710781f33de1a6f" ON "all_real_estate_ads"."real_estate_virtual_3d_tour_types" ("type")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_virtual_3d_tour_categories" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                CONSTRAINT "PK_562867852b64c71441439dd18ca" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_cb27ddcc770903cfa090e15241" ON "all_real_estate_ads"."real_estate_virtual_3d_tour_categories" ("name")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_virtual_3D_tour" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "url" character varying NOT NULL,
                "thumbnail" character varying,
                "real_estate_ad_id" integer,
                "real_estate_virtual_3d_tour_category_id" integer,
                "real_estate_virtual_3d_tour_type_id" integer,
                CONSTRAINT "PK_0bf9c123368c48bc016ef5f3b54" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_11fb626481a27b17c2796b3af7" ON "all_real_estate_ads"."real_estate_virtual_3D_tour" ("url")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_video" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "url" character varying NOT NULL,
                "is_professional_video" boolean,
                "thumbnail" character varying,
                "code" character varying,
                "deep_link" character varying,
                "real_estate_ad_id" integer,
                CONSTRAINT "PK_ab403c33adc6aa7b11afed2b845" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_video"."url" IS '[common field] direct link to video';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_video"."code" IS 'unique identifier of the video on the site';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_video"."deep_link" IS 'link to video on site'
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_8867544349ecf9d32f4e96d3fe" ON "all_real_estate_ads"."real_estate_video" ("url")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_suggested_text" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "subtitle" character varying,
                "title" character varying,
                "description" character varying,
                "real_estate_ad_id" integer,
                CONSTRAINT "REL_025f6e81c79c03d267c33c96ed" UNIQUE ("real_estate_ad_id"),
                CONSTRAINT "PK_70273b304ae29b85118a9485364" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_statuses" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "status" character varying NOT NULL,
                CONSTRAINT "PK_f2f09d27cdc60b707a1eca0a485" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_statuses"."status" IS 'ad status ex: good, bad...'
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_c2e5637f3f858b5f9ceaf3d741" ON "all_real_estate_ads"."real_estate_statuses" ("status")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_labels" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                "text" character varying,
                CONSTRAINT "PK_74e60b5892617477fb81797d401" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_c631126f7d3788c2bfcfdc5d5e" ON "all_real_estate_ads"."real_estate_labels" ("name")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_image" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "url" character varying NOT NULL,
                "code" character varying,
                "deep_link" character varying,
                "real_estate_ad_id" integer,
                "real_estate_image_tag_id" integer,
                CONSTRAINT "PK_7c99283579cefe0ac0827b1d6ea" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_image"."url" IS '[common field] direct link to image';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_image"."code" IS 'unique identifier of the image on the site';
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_image"."deep_link" IS 'link to image on site'
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_efdd68850ee1b69c0385e1174c" ON "all_real_estate_ads"."real_estate_image" ("url")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_housing_furnitures" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                CONSTRAINT "PK_1e6893dba0139d764dae4725ec7" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_97d0f4d687cb9d2709d3eca8bc" ON "all_real_estate_ads"."real_estate_housing_furnitures" ("name")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_features" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "has_parking_space" boolean NOT NULL DEFAULT false,
                "is_parking_space_included_in_price" boolean NOT NULL DEFAULT false,
                "has_terrace" boolean NOT NULL DEFAULT false,
                "has_lift" boolean NOT NULL DEFAULT false,
                "has_box_room" boolean NOT NULL DEFAULT false,
                "has_garden" boolean NOT NULL DEFAULT false,
                "has_swimming_pool" boolean NOT NULL DEFAULT false,
                "has_air_conditioning" boolean NOT NULL DEFAULT false,
                "real_estate_ad_id" integer,
                CONSTRAINT "REL_5eb7c0541f311bc3ab246d89c3" UNIQUE ("real_estate_ad_id"),
                CONSTRAINT "PK_be564818a5e55d226efb2d77fee" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_extended_types" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "type" character varying NOT NULL,
                CONSTRAINT "PK_44acc54fe61b629a996b190a1ec" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_7b4bf6a45a34c6e1f66cd9e4b7" ON "all_real_estate_ads"."real_estate_extended_types" ("type")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_energy_consumption_types" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "type" character varying NOT NULL,
                CONSTRAINT "PK_e1c5d9f64aa98fce89f8827d15f" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_92f094f61683f20dc291e90225" ON "all_real_estate_ads"."real_estate_energy_consumption_types" ("type")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_energy_consumption" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "prefix" character varying,
                "real_estate_energy_certification_id" integer,
                "real_estate_energy_consumption_type_id" integer,
                CONSTRAINT "REL_355e0e4cd7496a94d473f7eb99" UNIQUE ("real_estate_energy_certification_id"),
                CONSTRAINT "PK_8020f8707e95061d0e8d0533f2b" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_energy_certification" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "text" character varying,
                "real_estate_ad_id" integer,
                "real_estate_energy_certification_title_id" integer,
                CONSTRAINT "REL_2d957890a94f56ff2f3602e61b" UNIQUE ("real_estate_ad_id"),
                CONSTRAINT "PK_3c3c075e19f124d612671c79368" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_energy_certification_titles" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "title" character varying NOT NULL,
                CONSTRAINT "PK_5bfa39fe8230f3ede8a6fa64cb3" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_7b09c17d7f3d3b1f59772d14da" ON "all_real_estate_ads"."real_estate_energy_certification_titles" ("title")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_detailed_types" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "type" character varying NOT NULL,
                "real_estate_detailed_sub_type_id" integer,
                CONSTRAINT "PK_7343151728e538d4de290546448" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_e42029b3f28e67bd2b82402a77" ON "all_real_estate_ads"."real_estate_detailed_types" ("type")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_detailed_sub_types" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "type" character varying NOT NULL,
                CONSTRAINT "PK_e503b75de3720f47ef0076dd35f" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_de6a151ff10b4b4c318bf09e14" ON "all_real_estate_ads"."real_estate_detailed_sub_types" ("type")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_ad_states" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "state" character varying NOT NULL,
                CONSTRAINT "PK_5e05fe908119b5a6a8f31c1334d" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "all_real_estate_ads"."real_estate_ad_states"."state" IS 'ad state'
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_668272fb9c3f6fdb963d0e8268" ON "all_real_estate_ads"."real_estate_ad_states" ("state")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_ad_history" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "price" integer NOT NULL,
                "date" date,
                "is_active" boolean NOT NULL DEFAULT false,
                "real_estate_ad_id" integer,
                CONSTRAINT "PK_9a0736dcc4a02d8c5fc3d8acc53" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."districts" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                "municipality_id" integer,
                CONSTRAINT "PK_972a72ff4e3bea5c7f43a2b98af" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_68e0206f2df53a3c466ea42538" ON "all_real_estate_ads"."districts" ("name", "municipality_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."municipalities" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                "province_id" integer,
                CONSTRAINT "PK_9c4573349577306f221dda4d924" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_6733e38d2370f8a7beb78afc16" ON "all_real_estate_ads"."municipalities" ("name", "province_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."provinces" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                "country_id" integer,
                CONSTRAINT "PK_2e4260eedbcad036ec53222e0c7" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_fd27f19cd51ef788ce1f0583ec" ON "all_real_estate_ads"."provinces" ("name", "country_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."neighborhoods" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                "district_id" integer,
                CONSTRAINT "PK_249f3b7c3601adff79e56fa36f6" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_850e11739d4b3ebafa87634414" ON "all_real_estate_ads"."neighborhoods" ("name", "district_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_home_types" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "type" character varying NOT NULL,
                CONSTRAINT "PK_fa4418abf396a9b35a4d7b8fb57" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_031cc67ad829c12819bc0729e5" ON "all_real_estate_ads"."real_estate_home_types" ("type")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."seller_contacts" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                "phone" character varying,
                "seller_id" integer,
                CONSTRAINT "PK_06039974da72373b0dbbb65e6ea" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "all_real_estate_ads"."seller_contacts"."name" IS 'contact name';
            COMMENT ON COLUMN "all_real_estate_ads"."seller_contacts"."phone" IS 'contact phone'
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_3288ed57e8e2ac1182dfe515fb" ON "all_real_estate_ads"."seller_contacts" ("name", "phone", "seller_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "real_estate_ad_characteristics_description_key_id" integer,
                "real_estate_ad_characteristics_description_title_id" integer,
                "real_estate_ad_id" integer,
                CONSTRAINT "PK_d6d6a46cdac5e59f33985de20d4" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_keys" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "key" character varying NOT NULL,
                CONSTRAINT "PK_7b7105dedf52e8683b11bd50056" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_48ba827f392978745f9a9dc0ab" ON "all_real_estate_ads"."real_estate_ad_characteristics_description_keys" ("key")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_titles" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "title" character varying NOT NULL,
                CONSTRAINT "PK_15c4e49461fdfe77af1c83361f4" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_a6097db1fe90f8db4ded37a31a" ON "all_real_estate_ads"."real_estate_ad_characteristics_description_titles" ("title")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_detail_features_keys" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "key" character varying NOT NULL,
                CONSTRAINT "PK_c3030e6a30c5625ef181dc83c4e" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_1b66774c726d64e293009c40ba" ON "all_real_estate_ads"."real_estate_ad_characteristics_description_detail_features_keys" ("key")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_detail_features" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "phrase" character varying NOT NULL,
                "real_estate_characteristics_description_detail_features_key_id" integer,
                "real_estate_ad_characteristics_description_id" integer,
                CONSTRAINT "PK_4bc2355c9f0f240866ddc0a1d10" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."locations_codes" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "code" character varying NOT NULL,
                "country_id" integer,
                CONSTRAINT "PK_ddf80003c958b3f036e796d15f3" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_11b89a612d7210d71919553638" ON "all_real_estate_ads"."locations_codes" ("code", "country_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."seller_types" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "type" character varying NOT NULL,
                CONSTRAINT "PK_78470755f6f6606751e2bc80e1f" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "all_real_estate_ads"."seller_types"."type" IS 'seller type'
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_2720a615f77b7245b878438f6c" ON "all_real_estate_ads"."seller_types" ("type")
        `);
    await queryRunner.query(`
            CREATE TABLE "all_real_estate_ads"."real_estate_ad_labels" (
                "real_estate_ad_details_id" integer NOT NULL,
                "real_estate_label_id" integer NOT NULL,
                CONSTRAINT "PK_e666763170eca62490b3e2faeb1" PRIMARY KEY (
                    "real_estate_ad_details_id",
                    "real_estate_label_id"
                )
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_65dfdae5dd07b5cfb66c7b5845" ON "all_real_estate_ads"."real_estate_ad_labels" ("real_estate_ad_details_id")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_efbe28d28e291f4becb1737a16" ON "all_real_estate_ads"."real_estate_ad_labels" ("real_estate_label_id")
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_da73b7d9f2c571f5680335b6672" FOREIGN KEY ("seller_contact_id") REFERENCES "all_real_estate_ads"."seller_contacts"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_f55c0f40c87c5afe06866c88476" FOREIGN KEY ("real_estate_ad_state_id") REFERENCES "all_real_estate_ads"."real_estate_ad_states"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_0d00f44e538c1207b8abc2686da" FOREIGN KEY ("real_estate_extended_type_id") REFERENCES "all_real_estate_ads"."real_estate_extended_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_82944c2fdf677cc1e35ed26e900" FOREIGN KEY ("real_estate_type_id") REFERENCES "all_real_estate_ads"."real_estate_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_c221265ac63e8ee38b82b6f33d2" FOREIGN KEY ("real_estate_detailed_type_id") REFERENCES "all_real_estate_ads"."real_estate_detailed_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_0dc5910cb23c082476083cd984c" FOREIGN KEY ("district_id") REFERENCES "all_real_estate_ads"."districts"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_c1d4e50ee9c99e5b22ecaab79d3" FOREIGN KEY ("neighborhood_id") REFERENCES "all_real_estate_ads"."neighborhoods"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_8e7efc5bb69e68be3edde39c1a7" FOREIGN KEY ("municipality_id") REFERENCES "all_real_estate_ads"."municipalities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_646339579cca8c3359a3c3858ec" FOREIGN KEY ("real_estate_operation_type_id") REFERENCES "all_real_estate_ads"."real_estate_operation_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_a5c4f8513d65bf135c6edd45c62" FOREIGN KEY ("real_estate_status_id") REFERENCES "all_real_estate_ads"."real_estate_statuses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_a36713632859ca527da36d9a8a3" FOREIGN KEY ("real_estate_housing_furniture_id") REFERENCES "all_real_estate_ads"."real_estate_housing_furnitures"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_214cf7ec34adeda17913929f49e" FOREIGN KEY ("real_estate_home_type_id") REFERENCES "all_real_estate_ads"."real_estate_home_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_2cd0f74b9fd4844e24de09f80e7" FOREIGN KEY ("real_estate_ad_promotion_id") REFERENCES "all_real_estate_ads"."real_estate_ad"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_054bbac7748eec7fd773e0f7b5d" FOREIGN KEY ("real_estate_ad_promotion_type_id") REFERENCES "all_real_estate_ads"."real_estate_ad_promotion_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad"
            ADD CONSTRAINT "FK_737f6d113e8c6d7a45c49d34597" FOREIGN KEY ("locations_codes_id") REFERENCES "all_real_estate_ads"."locations_codes"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_details"
            ADD CONSTRAINT "FK_568d578471aea53a6b05fb06b97" FOREIGN KEY ("seller_id") REFERENCES "all_real_estate_ads"."seller"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_details"
            ADD CONSTRAINT "FK_f472401593f6a75a77f1f286113" FOREIGN KEY ("real_estate_type_id") REFERENCES "all_real_estate_ads"."real_estate_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_details"
            ADD CONSTRAINT "FK_311451be2bd64dbb25741709064" FOREIGN KEY ("real_estate_operation_type_id") REFERENCES "all_real_estate_ads"."real_estate_operation_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_address"
            ADD CONSTRAINT "FK_977c68add9c856eb9d96db99d19" FOREIGN KEY ("seller_id") REFERENCES "all_real_estate_ads"."seller"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller"
            ADD CONSTRAINT "FK_755e060ceecb1c372630fa81ce1" FOREIGN KEY ("seller_type_id") REFERENCES "all_real_estate_ads"."seller_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_virtual_3D_tour"
            ADD CONSTRAINT "FK_20058a7a2f39aa33e9bb76a7f2f" FOREIGN KEY ("real_estate_ad_id") REFERENCES "all_real_estate_ads"."real_estate_ad"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_virtual_3D_tour"
            ADD CONSTRAINT "FK_e7937a2927fb6eea29c468899c5" FOREIGN KEY ("real_estate_virtual_3d_tour_category_id") REFERENCES "all_real_estate_ads"."real_estate_virtual_3d_tour_categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_virtual_3D_tour"
            ADD CONSTRAINT "FK_767326751777e1afec3788a06c2" FOREIGN KEY ("real_estate_virtual_3d_tour_type_id") REFERENCES "all_real_estate_ads"."real_estate_virtual_3d_tour_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_video"
            ADD CONSTRAINT "FK_550f5f664511e2a26c2cde256a5" FOREIGN KEY ("real_estate_ad_id") REFERENCES "all_real_estate_ads"."real_estate_ad"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_suggested_text"
            ADD CONSTRAINT "FK_025f6e81c79c03d267c33c96ede" FOREIGN KEY ("real_estate_ad_id") REFERENCES "all_real_estate_ads"."real_estate_ad"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_image"
            ADD CONSTRAINT "FK_b86760a66a3a54e745bdd198513" FOREIGN KEY ("real_estate_ad_id") REFERENCES "all_real_estate_ads"."real_estate_ad"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_image"
            ADD CONSTRAINT "FK_a3fb120391d417833159b9c0a8b" FOREIGN KEY ("real_estate_image_tag_id") REFERENCES "all_real_estate_ads"."real_estate_image_tags"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_features"
            ADD CONSTRAINT "FK_5eb7c0541f311bc3ab246d89c37" FOREIGN KEY ("real_estate_ad_id") REFERENCES "all_real_estate_ads"."real_estate_ad"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_energy_consumption"
            ADD CONSTRAINT "FK_355e0e4cd7496a94d473f7eb998" FOREIGN KEY ("real_estate_energy_certification_id") REFERENCES "all_real_estate_ads"."real_estate_energy_certification"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_energy_consumption"
            ADD CONSTRAINT "FK_0ec6248af4458fc2484cb74cd4f" FOREIGN KEY ("real_estate_energy_consumption_type_id") REFERENCES "all_real_estate_ads"."real_estate_energy_consumption_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_energy_certification"
            ADD CONSTRAINT "FK_2d957890a94f56ff2f3602e61b4" FOREIGN KEY ("real_estate_ad_id") REFERENCES "all_real_estate_ads"."real_estate_ad"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_energy_certification"
            ADD CONSTRAINT "FK_7048ab465e44cb621efd5857cef" FOREIGN KEY ("real_estate_energy_certification_title_id") REFERENCES "all_real_estate_ads"."real_estate_energy_certification_titles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_detailed_types"
            ADD CONSTRAINT "FK_d3964f40db99688bdb0f79bd397" FOREIGN KEY ("real_estate_detailed_sub_type_id") REFERENCES "all_real_estate_ads"."real_estate_detailed_sub_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_history"
            ADD CONSTRAINT "FK_6155b84dcd43f6267b5fc0204dc" FOREIGN KEY ("real_estate_ad_id") REFERENCES "all_real_estate_ads"."real_estate_ad"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."districts"
            ADD CONSTRAINT "FK_263cfd8dff8fee8ea221c077975" FOREIGN KEY ("municipality_id") REFERENCES "all_real_estate_ads"."municipalities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."municipalities"
            ADD CONSTRAINT "FK_9d540866f82ef14e8fa8ea5e250" FOREIGN KEY ("province_id") REFERENCES "all_real_estate_ads"."provinces"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."provinces"
            ADD CONSTRAINT "FK_4148c03cb7bf422b9ee3ade134e" FOREIGN KEY ("country_id") REFERENCES "all_real_estate_ads"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."neighborhoods"
            ADD CONSTRAINT "FK_438854cb291da89c31b6dacc256" FOREIGN KEY ("district_id") REFERENCES "all_real_estate_ads"."districts"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_contacts"
            ADD CONSTRAINT "FK_8184c048172c653de9b9bd0db24" FOREIGN KEY ("seller_id") REFERENCES "all_real_estate_ads"."seller"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description"
            ADD CONSTRAINT "FK_1b893fe8aea03cad3e4e07536c1" FOREIGN KEY (
                    "real_estate_ad_characteristics_description_key_id"
                ) REFERENCES "all_real_estate_ads"."real_estate_ad_characteristics_description_keys"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description"
            ADD CONSTRAINT "FK_5ac5f06775dfc5033dda4ba11ed" FOREIGN KEY (
                    "real_estate_ad_characteristics_description_title_id"
                ) REFERENCES "all_real_estate_ads"."real_estate_ad_characteristics_description_titles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description"
            ADD CONSTRAINT "FK_9c66224f4f8ae6d8d38e7de6c7b" FOREIGN KEY ("real_estate_ad_id") REFERENCES "all_real_estate_ads"."real_estate_ad"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_detail_features"
            ADD CONSTRAINT "FK_6aa83579322622f62534c81f359" FOREIGN KEY (
                    "real_estate_characteristics_description_detail_features_key_id"
                ) REFERENCES "all_real_estate_ads"."real_estate_ad_characteristics_description_detail_features_keys"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_detail_features"
            ADD CONSTRAINT "FK_5816a0d5dd7b7d5746bf42f79ef" FOREIGN KEY ("real_estate_ad_characteristics_description_id") REFERENCES "all_real_estate_ads"."real_estate_ad_characteristics_description"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."locations_codes"
            ADD CONSTRAINT "FK_afc326d0750138017dd5c80142b" FOREIGN KEY ("country_id") REFERENCES "all_real_estate_ads"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_labels"
            ADD CONSTRAINT "FK_65dfdae5dd07b5cfb66c7b5845a" FOREIGN KEY ("real_estate_ad_details_id") REFERENCES "all_real_estate_ads"."real_estate_ad"("id") ON DELETE CASCADE ON UPDATE CASCADE
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_labels"
            ADD CONSTRAINT "FK_efbe28d28e291f4becb1737a16a" FOREIGN KEY ("real_estate_label_id") REFERENCES "all_real_estate_ads"."real_estate_labels"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_labels" DROP CONSTRAINT "FK_efbe28d28e291f4becb1737a16a"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_labels" DROP CONSTRAINT "FK_65dfdae5dd07b5cfb66c7b5845a"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."locations_codes" DROP CONSTRAINT "FK_afc326d0750138017dd5c80142b"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_detail_features" DROP CONSTRAINT "FK_5816a0d5dd7b7d5746bf42f79ef"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_detail_features" DROP CONSTRAINT "FK_6aa83579322622f62534c81f359"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description" DROP CONSTRAINT "FK_9c66224f4f8ae6d8d38e7de6c7b"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description" DROP CONSTRAINT "FK_5ac5f06775dfc5033dda4ba11ed"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description" DROP CONSTRAINT "FK_1b893fe8aea03cad3e4e07536c1"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_contacts" DROP CONSTRAINT "FK_8184c048172c653de9b9bd0db24"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."neighborhoods" DROP CONSTRAINT "FK_438854cb291da89c31b6dacc256"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."provinces" DROP CONSTRAINT "FK_4148c03cb7bf422b9ee3ade134e"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."municipalities" DROP CONSTRAINT "FK_9d540866f82ef14e8fa8ea5e250"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."districts" DROP CONSTRAINT "FK_263cfd8dff8fee8ea221c077975"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad_history" DROP CONSTRAINT "FK_6155b84dcd43f6267b5fc0204dc"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_detailed_types" DROP CONSTRAINT "FK_d3964f40db99688bdb0f79bd397"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_energy_certification" DROP CONSTRAINT "FK_7048ab465e44cb621efd5857cef"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_energy_certification" DROP CONSTRAINT "FK_2d957890a94f56ff2f3602e61b4"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_energy_consumption" DROP CONSTRAINT "FK_0ec6248af4458fc2484cb74cd4f"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_energy_consumption" DROP CONSTRAINT "FK_355e0e4cd7496a94d473f7eb998"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_features" DROP CONSTRAINT "FK_5eb7c0541f311bc3ab246d89c37"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_image" DROP CONSTRAINT "FK_a3fb120391d417833159b9c0a8b"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_image" DROP CONSTRAINT "FK_b86760a66a3a54e745bdd198513"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_suggested_text" DROP CONSTRAINT "FK_025f6e81c79c03d267c33c96ede"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_video" DROP CONSTRAINT "FK_550f5f664511e2a26c2cde256a5"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_virtual_3D_tour" DROP CONSTRAINT "FK_767326751777e1afec3788a06c2"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_virtual_3D_tour" DROP CONSTRAINT "FK_e7937a2927fb6eea29c468899c5"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_virtual_3D_tour" DROP CONSTRAINT "FK_20058a7a2f39aa33e9bb76a7f2f"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller" DROP CONSTRAINT "FK_755e060ceecb1c372630fa81ce1"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_address" DROP CONSTRAINT "FK_977c68add9c856eb9d96db99d19"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_details" DROP CONSTRAINT "FK_311451be2bd64dbb25741709064"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_details" DROP CONSTRAINT "FK_f472401593f6a75a77f1f286113"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."seller_details" DROP CONSTRAINT "FK_568d578471aea53a6b05fb06b97"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_737f6d113e8c6d7a45c49d34597"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_054bbac7748eec7fd773e0f7b5d"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_2cd0f74b9fd4844e24de09f80e7"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_214cf7ec34adeda17913929f49e"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_a36713632859ca527da36d9a8a3"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_a5c4f8513d65bf135c6edd45c62"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_646339579cca8c3359a3c3858ec"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_8e7efc5bb69e68be3edde39c1a7"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_c1d4e50ee9c99e5b22ecaab79d3"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_0dc5910cb23c082476083cd984c"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_c221265ac63e8ee38b82b6f33d2"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_82944c2fdf677cc1e35ed26e900"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_0d00f44e538c1207b8abc2686da"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_f55c0f40c87c5afe06866c88476"
        `);
    await queryRunner.query(`
            ALTER TABLE "all_real_estate_ads"."real_estate_ad" DROP CONSTRAINT "FK_da73b7d9f2c571f5680335b6672"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_efbe28d28e291f4becb1737a16"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_65dfdae5dd07b5cfb66c7b5845"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_ad_labels"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_2720a615f77b7245b878438f6c"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."seller_types"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_11b89a612d7210d71919553638"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."locations_codes"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_detail_features"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_1b66774c726d64e293009c40ba"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_detail_features_keys"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_a6097db1fe90f8db4ded37a31a"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_titles"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_48ba827f392978745f9a9dc0ab"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description_keys"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_ad_characteristics_description"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_3288ed57e8e2ac1182dfe515fb"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."seller_contacts"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_031cc67ad829c12819bc0729e5"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_home_types"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_850e11739d4b3ebafa87634414"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."neighborhoods"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_fd27f19cd51ef788ce1f0583ec"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."provinces"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_6733e38d2370f8a7beb78afc16"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."municipalities"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_68e0206f2df53a3c466ea42538"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."districts"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_ad_history"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_668272fb9c3f6fdb963d0e8268"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_ad_states"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_de6a151ff10b4b4c318bf09e14"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_detailed_sub_types"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_e42029b3f28e67bd2b82402a77"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_detailed_types"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_7b09c17d7f3d3b1f59772d14da"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_energy_certification_titles"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_energy_certification"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_energy_consumption"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_92f094f61683f20dc291e90225"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_energy_consumption_types"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_7b4bf6a45a34c6e1f66cd9e4b7"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_extended_types"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_features"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_97d0f4d687cb9d2709d3eca8bc"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_housing_furnitures"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_efdd68850ee1b69c0385e1174c"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_image"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_c631126f7d3788c2bfcfdc5d5e"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_labels"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_c2e5637f3f858b5f9ceaf3d741"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_statuses"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_suggested_text"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_8867544349ecf9d32f4e96d3fe"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_video"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_11fb626481a27b17c2796b3af7"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_virtual_3D_tour"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_cb27ddcc770903cfa090e15241"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_virtual_3d_tour_categories"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_ecd9e8235f5710781f33de1a6f"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_virtual_3d_tour_types"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_52e148cc4df0eeab90b45e4901"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_image_tags"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_1aec194684d550bbeb4864624d"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."seller"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."seller_address"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."seller_details"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_90efe7e8873c3ad8250f54a02b"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_ad"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_d234208be065fe42d434c3bfe4"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_ad_promotion_types"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_80d47f3ce4d4d6637ad5ded059"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_types"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_8c5497bbb1da6e2e954cd9edcb"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."countries"
        `);
    await queryRunner.query(`
            DROP INDEX "all_real_estate_ads"."IDX_40ce9ae00df18fa32026b8185a"
        `);
    await queryRunner.query(`
            DROP TABLE "all_real_estate_ads"."real_estate_operation_types"
        `);
  }
}
