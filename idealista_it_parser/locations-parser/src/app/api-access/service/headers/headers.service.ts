import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import * as crypto from 'crypto';
import { RequestFingerprint, UserAgent } from 'src/database/entities';
import { appVersion, DatabaseConnectionNames } from 'src/core/constants';
import { ApiAccessHeaders, AppConfig, IdealistaApiConfig } from 'src/libs/types';
import { Repository } from 'typeorm';

@Injectable()
export class HeadersService {
  private idealistaAppConfig: IdealistaApiConfig;

  constructor(
    @InjectRepository(UserAgent, DatabaseConnectionNames.LOCATIONS)
    private readonly userAgentRepository: Repository<UserAgent>,
    private readonly configService: ConfigService<AppConfig>,
  ) {
    this.idealistaAppConfig = this.configService.get<IdealistaApiConfig>('idealistaApi');
  }

  getUserTrackingId() {
    const uuid = crypto.randomUUID();
    return uuid.replace(/-/g, '');
  }

  private generateRandom16() {
    return parseInt(Math.random().toString().split('.').at(1)).toString(16).substring(0, 8);
  }

  getDeviceId() {
    const deviceId = this.generateRandom16() + this.generateRandom16();
    if (!Number(deviceId)) {
      return deviceId;
    }
    return this.getDeviceId();
  }

  async getRandomUserAgent() {
    return this.userAgentRepository.createQueryBuilder().orderBy('RANDOM()').getOne();
  }

  private getSignature(seed: string, method: string, query: string, body: any) {
    const key = this.idealistaAppConfig.signatureKey;
    const params = `${seed}${method}${query}${body}`;
    return crypto.createHmac('sha256', key).update(params).digest('hex');
  }

  getIdealistaAppBasicToken(username: string, password: string) {
    const credentials = `${username}:${password}`;

    const token = Buffer.from(credentials).toString('base64');
    return `Basic ${token}`;
  }

  getDefaultHeaders() {
    return {
      app_version: appVersion,
      pragma: 'no-cache',
      'cache-control': 'no-cache',
    };
  }

  async getAccessHeaders(
    fingerprint: RequestFingerprint,
    httpMethod: string,
    query: any,
    body: any,
  ): Promise<ApiAccessHeaders> {
    const seed = crypto.randomUUID();

    const signature = this.getSignature(seed, httpMethod, query, body);

    return {
      'user-tracking-id': fingerprint.userTrackingIdentifier,
      seed,
      'user-agent': fingerprint.userAgent.agent,
      authorization: `Bearer ${fingerprint.token}`,
      signature,
      device_identifier: fingerprint.deviceIdentifier,
    };
  }
}
