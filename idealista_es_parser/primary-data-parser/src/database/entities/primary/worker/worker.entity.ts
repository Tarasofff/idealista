import { DatabaseConnectionNames } from 'src/core/constants';
import { Entity, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { LocationProcessed } from '../location-processed/location.processed.entity';
import { Proxy } from '..';
import { EntityInit } from '../entity-init/entity.init';

@Entity('worker', { schema: DatabaseConnectionNames.PRIMARY })
export class Worker extends EntityInit {
  @OneToMany(() => LocationProcessed, (processed) => processed.worker, { cascade: true })
  processed: LocationProcessed[];

  @ManyToOne(() => Proxy, (proxy) => proxy.worker, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'proxy_id' })
  proxy: Proxy;
}
