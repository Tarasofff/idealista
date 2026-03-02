import { Injectable } from '@nestjs/common';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { HeadersInit } from 'node-fetch';
import { InjectRepository } from '@nestjs/typeorm';
import { RealEstateVideo } from 'src/database/entities';
import { DatabaseConnectionNames, storage } from 'src/libs/constants';
import { IsNull, Repository } from 'typeorm';
import helpers from 'src/libs/helpers';
import { CdnFiles } from 'src/libs/types';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { ProxyService } from 'src/app/fetch/service/proxy/proxy.service';
import { errorAttempts, connectionErrorMessages, connectionErrorStatusCodes } from 'src/app/fetch/constants';
import { PathControlService } from 'src/app/path-control/service/path.control.service';
import { UploadService } from 'src/app/cdn/service/upload/upload.service';

@Injectable()
export class VideoService {
  private proxyAttempts = errorAttempts.proxy.attempts;

  constructor(
    private readonly fetchService: FetchService,
    @InjectRepository(RealEstateVideo, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly videoRepository: Repository<RealEstateVideo>,
    private readonly uploadService: UploadService,
    private readonly loggerService: ConsoleLoggerService,
    private readonly proxyService: ProxyService,
    private readonly pathControlService: PathControlService,
  ) {}

  async onAppBootstrap() {
    const ext = 'mp4';

    for (;;) {
      const video = await this.getVideo();

      if (video) {
        const buffer = await this.download(video.url);
        if (buffer) {
          const cdnAdRootPath = await this.pathControlService.findOrSaveCdnAdRootPath(video.realEstateAd);

          const fullPath = `${cdnAdRootPath.path}/video/${video.code}.${ext}`;

          const base64 = buffer.toString('base64');

          const files: CdnFiles[] = [
            {
              base64,
              path: fullPath,
            },
          ];
          const upload = await this.uploadService.upload(files);
          const file = upload.at(0);

          if (file?.isSuccess && file?.cdnUrl) {
            const cndPath = storage.filePath + file.cdnUrl;

            await this.saveCdnLink(video.id, cndPath);
          } else {
            this.loggerService.error(upload, null, 'Upload not success');
          }
        }
      } else {
        await helpers.delay(120000);
      }

      await helpers.delay(1000);
    }
  }

  private async download(url: string): Promise<Buffer> {
    const headers: HeadersInit = {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36',
    };

    const proxy = await this.proxyService.getProxy();

    try {
      const response = await this.fetchService.fetch(
        url,
        {
          headers,
          method: 'GET',
        },
        {
          host: proxy.host,
          port: proxy.port,
          login: proxy.login,
          password: proxy.password,
        },
      );

      const bufferPromise = response.buffer();

      const timeoutPromise = new Promise<Buffer>((_, reject) =>
        setTimeout(() => {
          reject(new Error('Buffer request timed out'));
        }, 1800000),
      );
      return await Promise.race([bufferPromise, timeoutPromise]);
    } catch (error) {
      await helpers.delay(15000);

      const isMatchConnectionErrCode = helpers.isSomeIncludes(error?.code, connectionErrorMessages);
      const isMatchConnectionErrMessage = helpers.isSomeIncludes(error?.message, connectionErrorMessages);
      const isMatchConnectionErrStatus = connectionErrorStatusCodes.some((code) => code === error?.response?.status);

      if (
        (isMatchConnectionErrCode || isMatchConnectionErrMessage || isMatchConnectionErrStatus) &&
        this.proxyAttempts
      ) {
        --this.proxyAttempts;
        return this.download(url);
      }

      this.proxyAttempts = errorAttempts.proxy.attempts;

      this.loggerService.error(error, null, `Download video error url: ${url}`);
    }
  }

  private async getVideo() {
    return this.videoRepository.findOne({
      where: { cdnLink: IsNull() },
      order: { id: 'ASC' },
      relations: { realEstateAd: { municipality: { province: { country: true } } } },
    });
  }

  private async saveCdnLink(id: number, cdnLink: string) {
    return this.videoRepository.save({ id, cdnLink });
  }
}
