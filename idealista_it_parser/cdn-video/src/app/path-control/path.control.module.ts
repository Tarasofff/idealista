import { Module } from '@nestjs/common';
import { PathControlService } from './service/path.control.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CdnAdRootPaths, CdnPathHashControls } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/libs/constants';

@Module({
  imports: [TypeOrmModule.forFeature([CdnPathHashControls, CdnAdRootPaths], DatabaseConnectionNames.CDN)],
  providers: [PathControlService],
  exports: [PathControlService],
})
export class PathControlModule {}
