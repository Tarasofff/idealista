import { Entity, Column, Index, JoinColumn, ManyToOne } from 'typeorm';
import { DatabaseConnectionNames } from 'src/libs/constants';
import { CdnPathHashControls } from '../cdn-path-hash-controls/cdn.path.hash.controls.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('cdn_ad_root_paths', { schema: DatabaseConnectionNames.CDN })
export class CdnAdRootPaths extends EntityInit {
  @Column({ type: 'varchar', nullable: false, comment: 'cdn multimedia path' })
  path: string;

  @Index({ unique: true })
  @Column({ type: 'int', nullable: false, comment: 'ad id from all_real_estate_ads.real_estate_ad', name: 'ad_id' })
  adId: number;

  @ManyToOne(() => CdnPathHashControls, (cdnPathHashControls) => cdnPathHashControls.cdnAdRootPaths)
  @JoinColumn({ name: 'cdn_path_hash_control_id' })
  cdnPathHashControls: CdnPathHashControls;
}
