import { Entity, Column, Index, OneToMany } from 'typeorm';
import { DatabaseConnectionNames } from 'src/libs/constants';
import { Max, Min } from 'class-validator';
import { CdnAdRootPaths } from '../cdn-ad-root-paths/cdn.ad.root.path.entity';
import { EntityInit } from '../entity-init/entity.init';
import appConfig from 'src/config/app.config';

@Entity('cdn_path_hash_controls', { schema: DatabaseConnectionNames.CDN })
export class CdnPathHashControls extends EntityInit {
  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  path: string;

  @Column({ type: 'int', nullable: false })
  @Min(0)
  @Max(appConfig().cdnPathUsageLimit)
  limit: number;

  @Column({ nullable: false, type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;

  @OneToMany(() => CdnAdRootPaths, (cdnAdRootPaths) => cdnAdRootPaths.cdnPathHashControls)
  cdnAdRootPaths: CdnAdRootPaths[];
}
