import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { FetchHistory } from '../fetch-history/fetch.history.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('fetch_error')
export class FetchError extends EntityInit {
  @Column({ nullable: true, type: 'jsonb' })
  error: any;

  @OneToOne(() => FetchHistory, (fetchHistory) => fetchHistory.fetchError, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'fetch_history_id' })
  fetchHistory: FetchHistory;
}
