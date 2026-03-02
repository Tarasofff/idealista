import { Injectable } from '@nestjs/common';
import { WorkLogService } from '../work-log/work.log.service';
import { WorkRunService } from '../work-run/work.run.service';
import { WorkLogs, WorkRun } from 'src/database/entities';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { AppConfig, ParserConfig } from 'src/libs/types';
import { Repository } from 'typeorm';
import { DatabaseConnectionNames } from 'src/core/constants';

@Injectable()
export class WorkService {
  private runTime: number;

  constructor(
    private readonly workLogService: WorkLogService,
    private readonly workRunService: WorkRunService,
    @InjectRepository(WorkRun, DatabaseConnectionNames.LOCATIONS)
    private workRunRepository: Repository<WorkRun>,
    private readonly configService: ConfigService<AppConfig>,
    private readonly loggerService: ConsoleLoggerService,
  ) {
    this.runTime = this.configService.get<ParserConfig>('parser').runTime;
  }

  async getWork(): Promise<WorkLogs> {
    let activeWork = await this.workLogService.getActiveWork();
    if (!activeWork) {
      const runs = await this.workRunService.getAll();
      const hour = new Date().getHours();
      const activeRun = runs.filter((run) => run.hour === hour);
      if (activeRun.length) activeWork = await this.workLogService.createWork(activeRun[0]);
    }

    return activeWork;
  }

  async close(id: number): Promise<void> {
    await this.workLogService.setSuccess(id);
  }

  async saveWorkRun() {
    if (!this.runTime) {
      this.loggerService.error('Run time not set');
      return;
    }

    const runTime = await this.workRunRepository.findOne({ where: {}, order: { id: 'DESC' } });
    if (runTime) {
      if (runTime.hour !== this.runTime) {
        return await this.workRunRepository.save({ id: runTime.id, hour: this.runTime });
      }
    } else {
      return await this.workRunService.addItem(this.runTime);
    }
  }
}
