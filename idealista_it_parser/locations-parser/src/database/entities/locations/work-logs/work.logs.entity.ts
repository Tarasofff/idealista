import { DatabaseConnectionNames } from 'src/core/constants';
import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { WorkRun } from '../work-run/work.run.entity';
import { SearchCombinationsProcessed } from '../search-combinations-processed/search.combinations.processed.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('work_logs', { schema: DatabaseConnectionNames.LOCATIONS })
export class WorkLogs extends EntityInit {
  @Column({ nullable: false, type: 'varchar' })
  date: string;

  @Column({ nullable: false, default: false, type: 'boolean', name: 'is_success' })
  isSuccess: boolean;

  @ManyToOne(() => WorkRun, (workRun) => workRun.workLogs, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'work_run_id' })
  workRun: WorkRun;

  @OneToMany(() => SearchCombinationsProcessed, (searchCombinationsProcessed) => searchCombinationsProcessed.workLogs, {
    cascade: true,
  })
  searchCombinationsProcessed: SearchCombinationsProcessed[];
}
