import { DatabaseConnectionNames } from 'src/core/constants';
import { Entity, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { AdsProcessed, Proxy } from '..';
import { EntityInit } from '../entity-init/entity.init';

@Entity('worker', { schema: DatabaseConnectionNames.SECONDARY })
export class Worker extends EntityInit {
  @ManyToOne(() => Proxy, (proxy) => proxy.worker, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'proxy_id' })
  proxy: Proxy;

  @OneToMany(() => AdsProcessed, (adsProcessed) => adsProcessed.worker)
  adsProcessed: AdsProcessed[];
}
