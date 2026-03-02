import { Entity, Column, OneToOne, JoinColumn } from 'typeorm';
import { HttpRequestLogs } from '../http-request-logs/http.request.logs.entity';
import { DatabaseConnectionNames } from 'src/core/constants';
import { EntityInit } from '../entity-init/entity.init';

@Entity('http_error_logs', { schema: DatabaseConnectionNames.SECONDARY })
export class HttpErrorLogs extends EntityInit {
  @Column({ type: 'varchar', nullable: true })
  message: string;

  @Column({ type: 'jsonb', nullable: true })
  error: any;

  @OneToOne(() => HttpRequestLogs, (history) => history.error, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'http_request_logs_id' })
  httpRequestLogs: HttpRequestLogs;
}
