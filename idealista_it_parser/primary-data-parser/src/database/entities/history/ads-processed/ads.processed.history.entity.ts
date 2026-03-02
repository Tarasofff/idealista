import { Entity, Column } from 'typeorm';
import { DatabaseConnectionNames } from 'src/core/constants';
import { EntityInit } from '../entity-init/entity.init';

@Entity('ads_processed', { schema: DatabaseConnectionNames.HISTORY })
export class AdsProcessed extends EntityInit {
  @Column({ type: 'int', nullable: true, name: 'real_estate_ad_id' })
  adId: number;
}
