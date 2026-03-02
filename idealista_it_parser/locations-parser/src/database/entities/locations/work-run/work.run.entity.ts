import { Entity, Column, OneToMany } from 'typeorm';
import { Min, Max } from 'class-validator';
import { DatabaseConnectionNames } from 'src/core/constants';
import { WorkLogs } from '../work-logs/work.logs.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('work_run', { schema: DatabaseConnectionNames.LOCATIONS })
export class WorkRun extends EntityInit {
  @Column({ nullable: false, type: 'int' })
  @Min(0)
  @Max(23)
  hour: number;

  @OneToMany(() => WorkLogs, (workLogs) => workLogs.workRun, { cascade: true })
  workLogs: WorkLogs[];
}
