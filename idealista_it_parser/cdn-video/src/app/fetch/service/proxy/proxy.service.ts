import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Proxy } from 'src/database/entities';
import { Repository } from 'typeorm';
import appConfig from 'src/config/app.config';
import { DatabaseConnectionNames } from 'src/libs/constants';

@Injectable()
export class ProxyService {
  constructor(
    @InjectRepository(Proxy, DatabaseConnectionNames.CDN) private readonly proxyRepository: Repository<Proxy>,
  ) {}

  async getProxy() {
    // const proxy = await this.proxyRepository.findOne({
    //   where: {},
    // });

    const envProxy = appConfig().proxy;

    return envProxy;

    //   const proxyPayload: Partial<Proxy> = {
    //     ...envProxy,
    //   };

    //   if (proxy) {
    //     if (
    //       proxy.login !== envProxy.login ||
    //       proxy.password !== envProxy.password ||
    //       proxy.host !== envProxy.host ||
    //       proxy.port !== envProxy.port
    //     ) {
    //       proxyPayload.id = proxy.id;
    //     } else {
    //       return proxy;
    //     }
    //   }

    //   const proxyInstance = await this.proxyRepository.create(proxyPayload);
    //   return this.proxyRepository.save(proxyInstance);
  }
}
