import { Entity, Column, Index, OneToMany } from 'typeorm';
import { RequestFingerprint } from '..';
import { DatabaseConnectionNames } from 'src/core/constants';
import { EntityInit } from '../entity-init/entity.init';

@Entity('user_agent', { schema: DatabaseConnectionNames.SECONDARY })
export class UserAgent extends EntityInit {
  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  agent: string;

  @OneToMany(() => RequestFingerprint, (requests) => requests.userAgent)
  requests: RequestFingerprint[];
}
