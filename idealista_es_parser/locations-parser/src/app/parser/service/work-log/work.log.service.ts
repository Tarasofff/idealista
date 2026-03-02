import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { WorkLogs, WorkRun } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/core/constants';
import { ParserManagerService } from '../parser-manager/parser.manager.service';

@Injectable()
export class WorkLogService {
  constructor(
    @InjectRepository(WorkLogs, DatabaseConnectionNames.LOCATIONS)
    private workLogsRepository: Repository<WorkLogs>,
    private readonly parserManagerService: ParserManagerService,
  ) {}

  async createWork(workRun: WorkRun): Promise<WorkLogs> | null {
    const workers = await this.createLog(workRun, new Date());
    if (workers.isSuccess) return null;

    await this.parserManagerService.saveSearchCombinations(workers);

    return this.workLogsRepository.findOne({
      where: { id: workers.id, searchCombinationsProcessed: { isComplete: false } },
      relations: { searchCombinationsProcessed: true },
    });
  }

  async getActiveWork(): Promise<WorkLogs> {
    const currentDate = new Date().toISOString().split('T')[0];
    return this.workLogsRepository.findOne({
      where: {
        date: currentDate,
        isSuccess: false,
        searchCombinationsProcessed: { isComplete: false },
      },
      relations: { searchCombinationsProcessed: true },
    });
  }

  private async createLog(workRun: WorkRun, date: Date): Promise<WorkLogs> {
    const dateOnly = date.toISOString().split('T')[0];
    const workLog = await this.workLogsRepository.findOne({
      where: { date: dateOnly, workRun: { id: workRun.id } },
      relations: { workRun: true },
    });
    if (!workLog) {
      return this.workLogsRepository.save({ workRun, date: dateOnly });
    }
    return workLog;
  }

  async setSuccess(id: number): Promise<WorkLogs> {
    return this.workLogsRepository.save({ id, isSuccess: true });
  }
}
