import { DatabaseConnectionNames } from 'src/core/constants';
import { Entity, Column, JoinColumn, OneToMany, ManyToOne } from 'typeorm';
import { Locations } from '../locations/locations.entity';
import { SearchCombinationsProcessed } from '../search-combinations-processed/search.combination.processed.entity';
import { Worker } from '../worker/worker.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('location_processed', { schema: DatabaseConnectionNames.PRIMARY })
export class LocationProcessed extends EntityInit {
  @Column({ type: 'boolean', nullable: false, default: false, name: 'is_complete' })
  isComplete: boolean;

  @ManyToOne(() => Worker, (worker) => worker.processed, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'worker_id' })
  worker: Worker;

  @ManyToOne(() => Locations, (location) => location.processed)
  @JoinColumn({ name: 'location_id' })
  location: Locations;

  @OneToMany(() => SearchCombinationsProcessed, (combinations) => combinations.processed, { cascade: true })
  combinations: SearchCombinationsProcessed[];
}
