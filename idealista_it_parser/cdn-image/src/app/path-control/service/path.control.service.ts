import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CdnAdRootPaths, CdnPathHashControls, RealEstateAd } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/libs/constants';
import { EntityManager, Repository } from 'typeorm';
import crypto from 'crypto';
import { ConfigService } from '@nestjs/config';
import { AppConfig } from 'src/libs/types';

@Injectable()
export class PathControlService {
  private limit: number;

  constructor(
    @InjectRepository(CdnAdRootPaths, DatabaseConnectionNames.CDN)
    private readonly cdnAdRootPathsRepository: Repository<CdnAdRootPaths>,
    private readonly configService: ConfigService<AppConfig>,
  ) {
    this.limit = this.configService.get('cdnPathUsageLimit');
  }

  private isExpiredPath(createdAt: Date, date: Date) {
    const toLocaleCreatedAt = createdAt.toLocaleString('ru-RU');
    const [day, month, year] = toLocaleCreatedAt.split(',').at(0).split('.');

    const currentYear = String(date.getFullYear());
    const currentMonth = String(date.getMonth() + 1).padStart(2, '0');
    const currentDay = String(date.getDate()).padStart(2, '0');

    return !(year === currentYear && month === currentMonth && day === currentDay);
  }

  private async decrementLimitCdnPathHash(transaction: EntityManager, id: number, limit: number) {
    return transaction.save(CdnPathHashControls, { id, limit: --limit });
  }

  private generateRootPath(country: string, date: Date) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const year = date.getFullYear();

    return `idealista/ads/${country.toLowerCase()}/${year}/${month}/${day}/${crypto.randomUUID()}`;
  }

  private async findOrSaveCdnPathHashControl(transaction: EntityManager, country: string) {
    const date = new Date();

    const cdnPathHashControl = await transaction.findOne(CdnPathHashControls, {
      where: { isActive: true },
      order: { id: 'DESC' },
    });

    if (cdnPathHashControl) {
      const isExpiredPath = this.isExpiredPath(cdnPathHashControl.createdAt, date);

      if (!isExpiredPath && cdnPathHashControl.limit > 0) return cdnPathHashControl;

      await transaction.save(CdnPathHashControls, { id: cdnPathHashControl.id, isActive: false });
    }

    const rootPath = this.generateRootPath(country, date);
    return transaction.save(CdnPathHashControls, { path: rootPath, limit: this.limit });
  }

  async findOrSaveCdnAdRootPath(ad: RealEstateAd) {
    return this.cdnAdRootPathsRepository.manager.transaction('READ COMMITTED', async (transaction) => {
      let cdnAdRootPath = await transaction.findOne(CdnAdRootPaths, {
        where: { adId: ad.id },
        relations: { cdnPathHashControls: true },
      });

      let isNewCdnAdRootPath = false;

      if (!cdnAdRootPath) {
        const cdnPathHashControl = await this.findOrSaveCdnPathHashControl(
          transaction,
          ad.municipality.province.country.name,
        );

        const path = `${cdnPathHashControl.path}/${ad.code}`;

        cdnAdRootPath = await transaction.save(CdnAdRootPaths, {
          adId: ad.id,
          path,
          cdnPathHashControls: cdnPathHashControl,
        });

        isNewCdnAdRootPath = true;
      }

      if (isNewCdnAdRootPath) {
        await this.decrementLimitCdnPathHash(
          transaction,
          cdnAdRootPath.cdnPathHashControls.id,
          cdnAdRootPath.cdnPathHashControls.limit,
        );
      }

      return cdnAdRootPath;
    });
  }
}
