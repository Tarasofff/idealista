import { DatabaseConnectionNames } from 'src/core/constants';
import { OperationTypes, PropertyTypes } from 'src/libs/types';
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { LocationProcessed } from '..';
import { EntityInit } from '../entity-init/entity.init';

@Entity('search_combinations_processed', { schema: DatabaseConnectionNames.PRIMARY })
export class SearchCombinationsProcessed extends EntityInit {
  @Column({ type: 'boolean', nullable: false, default: false, name: 'is_complete' })
  isComplete: boolean;

  @Column({
    type: 'varchar',
    default: null,
    name: 'property_type',
    comment: 'breaking normalization for debugging purposes',
  })
  propertyType: PropertyTypes;

  @Column({ type: 'varchar', default: null, comment: 'breaking normalization for debugging purposes' })
  operation: OperationTypes;

  @Column({ type: 'int', default: 1 })
  page: number;

  @Column({ type: 'int', default: null, name: 'total_pages' })
  totalPages: number;

  @Column({ type: 'int', default: null, name: 'total_count' })
  totalCount: number;

  @Column({ type: 'int', default: null, name: 'items_per_page' })
  itemsPerPage: number;

  @ManyToOne(() => LocationProcessed, (location) => location.combinations, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'location_processed_id' })
  processed: LocationProcessed;
}
