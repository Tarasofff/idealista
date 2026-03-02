import { DatabaseConnectionNames } from 'src/core/constants';
import { Entity, Column, JoinColumn, ManyToOne, Index } from 'typeorm';
import { HttpErrorTypes } from '../http-error-types/http.error.types.entity';
import { Proxy } from '../proxy/proxy.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('http_error_limits', { schema: DatabaseConnectionNames.SECONDARY })
@Index(['proxy.id', 'type.id'], { unique: true })
export class HttpErrorLimit extends EntityInit {
  @Column({ nullable: false, type: 'int' })
  limit: number;

  @ManyToOne(() => Proxy, (proxy) => proxy.errorCounter, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'proxy_id' })
  proxy: Proxy;

  @ManyToOne(() => HttpErrorTypes, (type) => type.httpErrorLimits)
  @JoinColumn({ name: 'http_error_types_id' })
  type: HttpErrorTypes;
}
