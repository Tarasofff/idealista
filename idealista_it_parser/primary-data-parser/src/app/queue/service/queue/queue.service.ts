import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { QueueObject, queue } from 'async';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { Worker } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/core/constants';
import helpers from 'src/core/helpers';
import { ProxyConfig, AppConfig } from 'src/libs/types';
import { Repository } from 'typeorm';
import { ProxyService } from '../proxy/proxy.service';
import { WorkerService } from '../worker/worker.service';
import { HttpErrorLimitService } from 'src/app/api-access/service/http-error-limit/http.error.limit.service';
import { ParserManagerService } from 'src/app/parser/service/parser-manager/parser.manager.service';
import { ParserService } from 'src/app/parser/service/parser/parser.service';

@Injectable()
export class QueueService implements OnModuleInit {
  private proxy: ProxyConfig;
  private queue: QueueObject<number>;

  constructor(
    @InjectRepository(Worker, DatabaseConnectionNames.PRIMARY)
    private readonly workerRepository: Repository<Worker>,
    private readonly loggerService: ConsoleLoggerService,
    private readonly configService: ConfigService<AppConfig>,
    private readonly parserService: ParserService,
    private readonly proxyService: ProxyService,
    private readonly parserManagerService: ParserManagerService,
    private readonly httpErrorLimitService: HttpErrorLimitService,
    private readonly workerService: WorkerService,
  ) {
    this.proxy = this.configService.get<ProxyConfig>('proxy');
  }

  private pushQueue(workerId: number) {
    this.queue.push(workerId);
  }

  private async handleQueueError(error: any, workerId: number) {
    await helpers.delay(10000);

    this.loggerService.error(error, `Unexpected workerId: ${workerId} error`);

    this.pushQueue(workerId);
  }

  private async initQueue() {
    const concurrency = await this.workerRepository.count();

    this.queue = queue(async (workerId, complete) => {
      try {
        await this.parserService.run(workerId);

        complete();

        this.pushQueue(workerId);
      } catch (error) {
        complete();

        await this.handleQueueError(error, workerId);
      }
    }, concurrency);
  }

  private async setup() {
    await this.workerRepository.manager.transaction(async (transaction) => {
      const activeProxyIds: number[] = [];

      for (const key in this.proxy) {
        const numericKey = Number(key);
        const { host, port, login, password, workers } = this.proxy[numericKey];

        const proxy = await this.proxyService.findOrSaveProxy(transaction, host, port, login, password);
        await this.httpErrorLimitService.saveErrorsLimits(transaction, proxy);
        await this.workerService.manageWorkers(transaction, proxy.id, workers);

        activeProxyIds.push(proxy.id);
      }

      await this.proxyService.removeInactiveProxy(transaction, activeProxyIds);

      await this.parserManagerService.initLocationsProcessed(transaction);
    });
  }

  private async startQueue() {
    const workers = await this.workerRepository.find({ select: { id: true } });
    workers.forEach((worker) => {
      this.pushQueue(worker.id);
    });
  }

  //START POINT
  async onModuleInit() {
    if (!Object.keys(this.proxy).length) {
      this.loggerService.error(`Proxy not set`);
      return;
    }

    await this.setup();
    await this.initQueue();
    await this.startQueue();
  }
}
