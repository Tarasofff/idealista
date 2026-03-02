import { Entity, Column, Index, JoinColumn, ManyToOne } from 'typeorm';
import { DatabaseConnectionNames } from 'src/core/constants';
import { WorkLogs } from '../work-logs/work.logs.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('search_combinations_processed', { schema: DatabaseConnectionNames.LOCATIONS })
@Index(['prefix', 'workLogs.id'], { unique: true })
export class SearchCombinationsProcessed extends EntityInit {
  @Column({ type: 'varchar', nullable: false })
  prefix: string;

  @Column({ type: 'boolean', nullable: false, default: false, name: 'is_complete' })
  isComplete: boolean;

  @ManyToOne(() => WorkLogs, (workLogs) => workLogs.searchCombinationsProcessed, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'work_logs_id' })
  workLogs: WorkLogs;
}
