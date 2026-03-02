import { Injectable } from '@nestjs/common';
import { Worker, Proxy } from 'src/database/entities';
import { EntityManager } from 'typeorm';

@Injectable()
export class WorkerService {
  private async saveWorkers(transaction: EntityManager, proxy: Proxy, workers: number) {
    while (workers) {
      await transaction.save(Worker, { proxy });
      --workers;
    }
  }

  private async removeWorkers(transaction: EntityManager, proxyId: number, workers: number) {
    while (workers) {
      const lastWorker = await transaction.findOne(Worker, {
        where: { proxy: { id: proxyId } },
        relations: { proxy: true },
        order: { id: 'DESC' },
      });

      await transaction.remove(Worker, lastWorker);
      --workers;
    }
  }

  async manageWorkers(transaction: EntityManager, proxyId: number, workers: number) {
    const proxy = await transaction.findOne(Proxy, { where: { id: proxyId }, relations: { worker: true } });
    const countOfExistWorkers = proxy.worker?.length;

    if (!countOfExistWorkers) {
      await this.saveWorkers(transaction, proxy, workers);
    } else if (countOfExistWorkers !== workers) {
      if (countOfExistWorkers < workers) {
        const newWorkersCount = workers - countOfExistWorkers;
        await this.saveWorkers(transaction, proxy, newWorkersCount);
      } else {
        const workersToDelete = countOfExistWorkers - workers;
        await this.removeWorkers(transaction, proxy.id, workersToDelete);
      }
    }
  }
}
