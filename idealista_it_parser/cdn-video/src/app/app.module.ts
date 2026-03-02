import { PathControlModule } from './path-control/path.control.module';
import { CdnModule } from './cdn/cdn.module';
import { FetchModule } from './fetch/fetch.module';
import { LoggerModule } from './logger/logger.module';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from 'src/config/app.config';
import { DatabaseConnectionNames } from 'src/libs/constants';
import { AppConfig, DatabaseConnection, DbConnectionFieldName } from 'src/libs/types/app.config.type';
import { VideoModule } from './video/video.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
      useFactory: (configService: ConfigService<AppConfig>) => ({
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.allRealEstateAds,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.CDN,
      useFactory: (configService: ConfigService<AppConfig>) => ({
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.cdn,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    PathControlModule,
    CdnModule,
    FetchModule,
    LoggerModule,
    VideoModule,
  ],
  exports: [CdnModule, FetchModule, LoggerModule, ConfigModule, PathControlModule],
  providers: [],
})
export class AppModule {}
