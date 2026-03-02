import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from 'src/config/app.config';
import { seeder } from 'nestjs-seeder';
import { LoggerModule } from 'src/app/logger/logger.module';
import { AppConfig, DatabaseConnection, DbConnectionFieldName } from 'src/libs/types';
import { UserAgentSeeder } from './user-agent/user.agent.seeed';
import { DatabaseConnectionNames } from 'src/core/constants';
import { UserAgent } from '../entities';

seeder({
  imports: [
    LoggerModule,
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.LOCATIONS,
      useFactory: (configService: ConfigService<AppConfig>) => ({
        name: DatabaseConnectionNames.LOCATIONS,
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.locations,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([UserAgent], DatabaseConnectionNames.LOCATIONS),
  ],
}).run([
  //sequence matters!!!
  UserAgentSeeder,
]);
