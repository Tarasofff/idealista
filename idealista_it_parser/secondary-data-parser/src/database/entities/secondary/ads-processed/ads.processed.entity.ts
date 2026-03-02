import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import { DatabaseConnectionNames } from 'src/core/constants';
import { EntityInit } from '../entity-init/entity.init';
import { Worker } from '../worker/worker.entity';

@Entity('ads_processed', { schema: DatabaseConnectionNames.SECONDARY })
export class AdsProcessed extends EntityInit {
  @Column({ type: 'int', nullable: true, name: 'real_estate_ad_id' })
  adId: number;

  @ManyToOne(() => Worker, (worker) => worker.adsProcessed, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'worker_id' })
  worker: Worker;
}
