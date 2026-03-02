import { Entity, Column, ManyToOne, JoinColumn, OneToOne } from 'typeorm';
import { RequestFingerprint } from '..';
import { HttpErrorLogs } from '../http-error-logs/http.error.logs.entity';
import { DatabaseConnectionNames } from 'src/core/constants';
import { EntityInit } from '../entity-init/entity.init';

@Entity('http_request_logs', { schema: DatabaseConnectionNames.SECONDARY })
export class HttpRequestLogs extends EntityInit {
  @Column({ type: 'varchar', nullable: false })
  url: string;

  @Column({ type: 'varchar', nullable: false })
  method: string;

  @Column({ type: 'jsonb', nullable: true })
  headers: any;

  @Column({ type: 'jsonb', nullable: true })
  body: any;

  @Column({ type: 'boolean', nullable: false, default: false, name: 'is_success' })
  isSuccess: boolean;

  @OneToOne(() => HttpErrorLogs, (error) => error.httpRequestLogs, { cascade: true })
  error: HttpErrorLogs;

  @ManyToOne(() => RequestFingerprint, (requestFingerprint) => requestFingerprint.httpRequestLogs, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'request_fingerprint_id' })
  requestFingerprint: RequestFingerprint;
}
