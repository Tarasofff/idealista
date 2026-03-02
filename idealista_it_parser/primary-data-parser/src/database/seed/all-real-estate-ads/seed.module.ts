import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from 'src/config/app.config';
import { seeder } from 'nestjs-seeder';
import { LoggerModule } from 'src/app/logger/logger.module';
import { AppConfig, DatabaseConnection, DbConnectionFieldName } from 'src/libs/types';
import {
  Seller,
  SellerTypes,
  Countries,
  RealEstateOperationTypes,
  RealEstateTypes,
  RealEstateAdStates,
} from 'src/database/entities';
import { CountriesSeeder } from './countries/countries.seed';
import { DefaultSellerSeeder } from './default-seller/default.seller.seed';
import { RealEstateOperationTypeSeeder } from './real-estate-operation-type/real.estate.operation.type.seed';
import { RealEstateStatesSeeder } from './real-estate-states/real.estate.states.seed';
import { RealEstateTypesSeeder } from './real-estate-types/real.estate.types.seed';
import { DefaultSellerTypesSeeder } from './seller-types/seller.types.seed';
import { DatabaseConnectionNames } from 'src/core/constants';

seeder({
  imports: [
    LoggerModule,
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
      useFactory: (configService: ConfigService<AppConfig>) => ({
        name: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.allRealEstateAds,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature(
      [Seller, SellerTypes, Countries, RealEstateOperationTypes, RealEstateTypes, RealEstateAdStates],
      DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
    ),
  ],
}).run([
  //sequence matters!!!
  DefaultSellerTypesSeeder,
  DefaultSellerSeeder,
  CountriesSeeder,
  RealEstateTypesSeeder,
  RealEstateStatesSeeder,
  RealEstateOperationTypeSeeder,
  RealEstateTypesSeeder,
]);
