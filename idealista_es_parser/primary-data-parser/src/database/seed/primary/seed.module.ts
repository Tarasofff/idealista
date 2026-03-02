import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from 'src/config/app.config';
import { Locations, UserAgent } from '../../entities';
import { seeder } from 'nestjs-seeder';
import { LoggerModule } from 'src/app/logger/logger.module';
import { AppConfig, DatabaseConnection, DbConnectionFieldName } from 'src/libs/types';
import { UserAgentSeeder } from './user-agent/user.agent.seed';
import { DatabaseConnectionNames } from 'src/core/constants';
import { LocationsSeeder } from './locations/locations.seed';

seeder({
  imports: [
    LoggerModule,
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.PRIMARY,
      useFactory: (configService: ConfigService<AppConfig>) => ({
        name: DatabaseConnectionNames.PRIMARY,
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.primary,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([UserAgent, Locations], DatabaseConnectionNames.PRIMARY),
  ],
}).run([UserAgentSeeder, LocationsSeeder]);
