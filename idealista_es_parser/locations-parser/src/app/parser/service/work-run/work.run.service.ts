import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { WorkRun } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/core/constants';

@Injectable()
export class WorkRunService {
  constructor(
    @InjectRepository(WorkRun, DatabaseConnectionNames.LOCATIONS)
    private workRunRepository: Repository<WorkRun>,
  ) {}

  async addItem(hour: number): Promise<WorkRun> {
    const workRun = await this.workRunRepository.findOne({ where: { hour } });
    if (!workRun) return this.workRunRepository.save({ hour });
    return workRun;
  }

  async getAll(): Promise<WorkRun[]> {
    return this.workRunRepository.find({ select: ['id', 'hour'] });
  }
}
