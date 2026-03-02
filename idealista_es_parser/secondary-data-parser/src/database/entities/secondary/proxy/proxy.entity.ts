import { DatabaseConnectionNames } from 'src/core/constants';
import { Entity, Column, Index, AfterLoad, BeforeInsert, BeforeUpdate, OneToMany } from 'typeorm';
import { Worker } from '../worker/worker.entity';
import crypto from 'crypto';
import appConfig from 'src/config/app.config';
import { HttpErrorLimit } from '../http-error-limits/http.error.limits.entity';

import { RequestFingerprint } from '../request-fingerprint/request.fingerprint.entity';
import { EntityInit } from '../entity-init/entity.init';

@Entity('proxy', { schema: DatabaseConnectionNames.SECONDARY })
@Index(['port', 'host'], { unique: true })
export class Proxy extends EntityInit {
  @Column({ nullable: false, type: 'int' })
  port: number;

  @Column({ nullable: false, type: 'varchar' })
  host: string;

  @Column({ nullable: false, type: 'varchar' })
  login: string;

  @Column({ nullable: false, type: 'varchar' })
  password: string;

  @OneToMany(() => Worker, (worker) => worker.proxy, { cascade: true })
  worker: Worker[];

  @OneToMany(() => HttpErrorLimit, (errorCounter) => errorCounter.proxy, { cascade: true })
  errorCounter: HttpErrorLimit[];

  @OneToMany(() => RequestFingerprint, (fingerprint) => fingerprint.proxy, { cascade: true })
  fingerprint: RequestFingerprint[];

  @BeforeInsert()
  @BeforeUpdate()
  encryptPassword() {
    const iv = crypto.randomBytes(appConfig().crypto.vector);
    const cipher = crypto.createCipheriv('aes-256-cbc', appConfig().crypto.secretKey, iv);
    let encrypted = cipher.update(this.password, 'utf8', 'base64');
    encrypted += cipher.final('base64');
    this.password = Buffer.from(`${iv.toString('base64')}:${encrypted}`).toString('base64');
  }

  @AfterLoad()
  decryptPassword() {
    const [ivStr, encrypted] = Buffer.from(this.password, 'base64').toString('utf-8').split(':');
    const iv = Buffer.from(ivStr, 'base64');
    const decipher = crypto.createDecipheriv('aes-256-cbc', appConfig().crypto.secretKey, iv);
    let decrypted = decipher.update(encrypted, 'base64', 'utf8');
    decrypted += decipher.final('utf8');
    this.password = decrypted;
  }
}
