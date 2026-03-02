import { Entity, Column, Index, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { HttpRequestLogs, UserAgent, Proxy } from '..';
import { DatabaseConnectionNames } from 'src/core/constants';
import { EntityInit } from '../entity-init/entity.init';

@Entity('request_fingerprint', { schema: DatabaseConnectionNames.LOCATIONS })
export class RequestFingerprint extends EntityInit {
  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false, name: 'device_identifier' })
  deviceIdentifier: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', nullable: false, name: 'user_tracking_identifier' })
  userTrackingIdentifier: string;

  @Column({ nullable: true, type: 'int', name: 'expires_in' })
  expiresIn: number;

  @Column({ nullable: true, type: 'varchar' })
  token: string;

  @Column({ nullable: false, type: 'varchar', name: 'api_key' })
  apiKey: string;

  @Column({
    type: 'int',
    nullable: false,
    name: 'usage_limit',
    default: 0,
  })
  usageLimit: number;

  @ManyToOne(() => UserAgent, (userAgent) => userAgent.requests, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'user_agent_id' })
  userAgent: UserAgent;

  @ManyToOne(() => Proxy, (proxy) => proxy.fingerprint, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'proxy_id' })
  proxy: Proxy;

  @OneToMany(() => HttpRequestLogs, (httpRequestLogs) => httpRequestLogs.requestFingerprint, { cascade: true })
  httpRequestLogs: HttpRequestLogs[];
}
