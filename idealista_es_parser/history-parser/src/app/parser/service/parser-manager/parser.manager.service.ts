import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AdsProcessed, Worker } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/core/constants';
import { IsNull, Repository } from 'typeorm';

@Injectable()
export class ParserManagerService {
  constructor(
    @InjectRepository(AdsProcessed, DatabaseConnectionNames.HISTORY)
    private readonly adsProcessedRepository: Repository<AdsProcessed>,
  ) {}

  async deleteAdProcessed(id: number) {
    return this.adsProcessedRepository.delete({ id });
  }

  async getAdProcessed(workerId: number) {
    return this.adsProcessedRepository.manager.transaction(async (transaction) => {
      const lockQuery = `LOCK TABLE ${DatabaseConnectionNames.HISTORY}.${this.adsProcessedRepository.metadata.tableName} IN SHARE UPDATE EXCLUSIVE MODE`;
      await transaction.query(lockQuery);

      const adInProcess = await transaction.findOne(AdsProcessed, {
        where: { worker: { id: workerId } },
        order: { id: 'ASC' },
        relations: { worker: true },
      });
      if (adInProcess) return adInProcess;

      const adProcessed = await transaction.findOne(AdsProcessed, {
        where: { worker: IsNull() },
        order: { id: 'ASC' },
        relations: { worker: true },
      });

      if (adProcessed) {
        const worker = await transaction.findOne(Worker, { where: { id: workerId } });

        await transaction.save(AdsProcessed, { id: adProcessed.id, worker: worker });
        return transaction.findOne(AdsProcessed, { where: { id: adProcessed.id } });
      }
    });
  }
}
