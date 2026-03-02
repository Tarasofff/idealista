import { Module } from '@nestjs/common';
import { LocationsService } from './service/locations.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseConnectionNames } from 'src/core/constants';
import { Locations } from 'src/database/entities';

@Module({
  imports: [TypeOrmModule.forFeature([Locations], DatabaseConnectionNames.PRIMARY)],
  providers: [LocationsService],
  exports: [LocationsService],
})
export class LocationsModule {}
