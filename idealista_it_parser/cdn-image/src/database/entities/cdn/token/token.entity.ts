import { Entity, Column, Index } from 'typeorm';
import { DatabaseConnectionNames } from 'src/libs/constants';
import { EntityInit } from '../entity-init/entity.init';

@Entity('token', { schema: DatabaseConnectionNames.CDN })
export class Token extends EntityInit {
  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false })
  token: string;
}
