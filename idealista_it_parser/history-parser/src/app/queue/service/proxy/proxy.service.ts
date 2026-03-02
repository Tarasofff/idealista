import { Injectable } from '@nestjs/common';
import { Proxy } from 'src/database/entities';
import { EntityManager, In, Not } from 'typeorm';

@Injectable()
export class ProxyService {
  async removeInactiveProxy(transaction: EntityManager, activeProxyIds: number[]) {
    const inactiveProxy = await transaction.find(Proxy, { where: { id: Not(In(activeProxyIds)) } });
    return transaction.remove(Proxy, inactiveProxy);
  }

  async findOrSaveProxy(transaction: EntityManager, host: string, port: number, login: string, password: string) {
    const proxy = await transaction.findOne(Proxy, {
      where: { host, port },
      relations: { worker: true },
    });

    let proxyData: Partial<Proxy> = { host, port, login, password };

    if (proxy) {
      if (proxy.login === login && proxy.password === password) {
        return proxy;
      }

      proxyData = { id: proxy.id, login, password };
    }
    const proxyInstance = await transaction.create(Proxy, proxyData);
    return transaction.save(Proxy, proxyInstance);
  }
}
