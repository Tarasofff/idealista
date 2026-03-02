import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RequestFingerprint, Proxy } from 'src/database/entities';
import { MoreThan, Repository } from 'typeorm';
import helpers from 'src/core/helpers';
import { ConfigService } from '@nestjs/config';
import { AppConfig, FingerprintOptions, IdealistaApiConfig, Limits } from 'src/libs/types/app.config.type';
import { DatabaseConnectionNames } from 'src/core/constants';
import { HeadersService } from '../headers/headers.service';
import { ApiAuthService } from '../auth/api.auth.service';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class FingerprintService {
  private usageLimit: Limits;
  private idealistaApi: IdealistaApiConfig;

  constructor(
    @InjectRepository(RequestFingerprint, DatabaseConnectionNames.SECONDARY)
    private readonly requestFingerprintRepository: Repository<RequestFingerprint>,
    @InjectRepository(Proxy, DatabaseConnectionNames.SECONDARY)
    private readonly proxyRepository: Repository<Proxy>,
    private readonly configService: ConfigService<AppConfig>,
    private readonly requestHeadersService: HeadersService,
    private readonly apiAuthService: ApiAuthService,
  ) {
    this.usageLimit = this.configService.get<FingerprintOptions>('fingerprint').usageLimit;
    this.idealistaApi = this.configService.get<IdealistaApiConfig>('idealistaApi');
  }

  async getFingerprint(workerId: number): Promise<RequestFingerprint> {
    const fingerprint = await this.requestFingerprintRepository.findOne({
      where: { usageLimit: MoreThan(0), proxy: { worker: { id: workerId } } },
      relations: {
        userAgent: true,
        proxy: { worker: true },
      },
    });

    if (fingerprint) {
      const isFingerprintExpired = this.isFingerprintExpired(fingerprint.createdAt, fingerprint.expiresIn);
      if (!isFingerprintExpired) return fingerprint;
    }

    return this.saveFingerprint(workerId);
  }

  async setUsageLimit(id: number, usageLimit: number) {
    return this.requestFingerprintRepository.save({
      id,
      usageLimit,
    });
  }

  private async saveFingerprint(workerId: number): Promise<RequestFingerprint> {
    const userTrackingIdentifier = this.requestHeadersService.getUserTrackingId();
    const deviceIdentifier = this.requestHeadersService.getDeviceId();

    const existFingerprint = await this.requestFingerprintRepository.findOne({
      where: [{ deviceIdentifier }, { userTrackingIdentifier }],
    });

    if (existFingerprint) return this.saveFingerprint(workerId);

    const proxy = await this.proxyRepository.findOne({
      where: { worker: { id: workerId } },
      relations: { worker: true },
    });

    const userAgent = await this.requestHeadersService.getRandomUserAgent();

    const fingerprint = await this.requestFingerprintRepository.save({
      apiKey: this.idealistaApi.apiKey,
      deviceIdentifier,
      userTrackingIdentifier,
      userAgent,
      proxy,
    });

    const authData = await this.apiAuthService.auth(fingerprint);

    await this.requestFingerprintRepository.save({
      id: fingerprint.id,
      expiresIn: authData.expires_in,
      usageLimit: helpers.getRandomNumber(this.usageLimit.min, this.usageLimit.max),
      token: authData.access_token,
    });

    return this.requestFingerprintRepository.findOne({
      where: { id: fingerprint.id },
      relations: { userAgent: true, proxy: true },
    });
  }

  private isFingerprintExpired(date: Date, expiresIn: number): boolean {
    const updatedAtTimestamp = new Date(date).getTime();
    const currentTimestamp = new Date().getTime();

    const elapsedMilliseconds = currentTimestamp - updatedAtTimestamp;
    const elapsedSeconds = elapsedMilliseconds / 1000;

    return elapsedSeconds >= expiresIn;
  }

  @Cron(CronExpression.EVERY_4_HOURS)
  async autoClearingOutdatedFingerprints() {
    const subquery = this.requestFingerprintRepository
      .createQueryBuilder()
      .select('id')
      .where("updated_at < NOW() - INTERVAL '30 day'")
      .andWhere('usage_limit = :usageLimit', { usageLimit: 0 })
      .limit(10000);

    await this.requestFingerprintRepository
      .createQueryBuilder()
      .delete()
      .where(`id IN (${subquery.getQuery()})`)
      .setParameters(subquery.getParameters())
      .execute();
  }
}
