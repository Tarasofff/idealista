import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from 'src/config/app.config';
import { seeder } from 'nestjs-seeder';
import { LoggerModule } from 'src/app/logger/logger.module';
import { AppConfig, DatabaseConnection, DbConnectionFieldName } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/libs/constants';
import { Token } from '../entities';
import { TokenSeeder } from './token/token.seed';
import { FetchModule } from 'src/app/fetch/fetch.module';
import { CdnModule } from 'src/app/cdn/cdn.module';

seeder({
  imports: [
    LoggerModule,
    CdnModule,
    FetchModule,
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.CDN,
      useFactory: (configService: ConfigService<AppConfig>) => ({
        name: DatabaseConnectionNames.CDN,
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.cdn,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([Token], DatabaseConnectionNames.CDN),
  ],
}).run([TokenSeeder]);
