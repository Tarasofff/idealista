import { DatabaseConnectionNames } from 'src/core/constants';
import { Entity, Column, Index, OneToMany } from 'typeorm';
import { HttpErrorLimit } from '../http-error-limits/http.error.limits.entity';
import { HttpErrorTypeValue } from 'src/libs/types';
import { EntityInit } from '../entity-init/entity.init';

@Entity('http_error_types', { schema: DatabaseConnectionNames.LOCATIONS })
export class HttpErrorTypes extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: HttpErrorTypeValue;

  @OneToMany(() => HttpErrorLimit, (httpErrorLimits) => httpErrorLimits.type)
  httpErrorLimits: HttpErrorLimit[];
}
