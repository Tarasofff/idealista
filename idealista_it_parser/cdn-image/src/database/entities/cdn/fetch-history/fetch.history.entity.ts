import { Column, Entity, OneToOne } from 'typeorm';
import { FetchError } from '../fetch-error/fetch.error.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('fetch_history')
export class FetchHistory extends EntityInit {
  @Column({ nullable: false, type: 'boolean', default: false, name: 'is_success' })
  isSuccess: boolean;

  @Column({ nullable: false, type: 'varchar' })
  url: string;

  @Column({ nullable: true, type: 'jsonb' })
  headers: string;

  @Column({ nullable: true, type: 'jsonb' })
  body: string;

  @OneToOne(() => FetchError, (fetchError) => fetchError.fetchHistory, { cascade: true })
  fetchError: FetchError;
}
