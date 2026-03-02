import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { HttpErrorLimitService } from 'src/app/api-access/service/http-error-limit/http.error.limit.service';
import { DatabaseConnectionNames } from 'src/core/constants';
import { Proxy } from 'src/database/entities';
import { ProxyAuth } from 'src/libs/types';
import { Repository, EntityManager, Not } from 'typeorm';

@Injectable()
export class ProxyService {
  constructor(
    @InjectRepository(Proxy, DatabaseConnectionNames.LOCATIONS)
    private readonly proxyRepository: Repository<Proxy>,
    private readonly httpErrorLimitService: HttpErrorLimitService,
  ) {}

  private async removeInactiveProxy(transaction: EntityManager, id: number) {
    const inactiveProxy = await transaction.find(Proxy, { where: { id: Not(id) } });
    return transaction.remove(Proxy, inactiveProxy);
  }

  async manageProxy(proxyConnection: ProxyAuth) {
    await this.proxyRepository.manager.transaction(async (transaction) => {
      const proxy = await transaction.findOne(Proxy, {
        where: { host: proxyConnection.host, port: proxyConnection.port },
      });

      const proxyInstance = await transaction.create(
        Proxy,
        proxy ? { id: proxy.id, login: proxyConnection.login, password: proxyConnection.password } : proxyConnection,
      );
      const saveProxy = await transaction.save(Proxy, proxyInstance);

      await this.httpErrorLimitService.saveErrorsLimits(transaction, saveProxy);

      await this.removeInactiveProxy(transaction, saveProxy.id);
    });
  }
}
