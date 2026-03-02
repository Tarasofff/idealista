import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { UserAgent } from 'src/database/entities';
import { Repository } from 'typeorm';
import userAgents from '../../../../libs/static/user-agents/user-agents_dalvik_application.json';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { DatabaseConnectionNames } from 'src/core/constants';

@Injectable()
export class UserAgentSeeder implements Seeder {
  constructor(
    @InjectRepository(UserAgent, DatabaseConnectionNames.PRIMARY)
    private readonly userAgentRepository: Repository<UserAgent>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async seed(): Promise<void> {
    await this.createUserAgents();
  }

  private validate(agent: string) {
    const minAndroidVersionRegex = /Android\s+([9-9]|[1-9]\d+)/;
    const dalvikVersionRegex = /^Dalvik\/2\.1\.0/;
    const excludeSymbols = ['[', '?', '!', 'XFF', '{', '}', ']', 'TV', 'Watch', ':'];
    return (
      minAndroidVersionRegex.test(agent) &&
      dalvikVersionRegex.test(agent) &&
      !excludeSymbols.some((symbol) => agent.toLowerCase().includes(symbol.toLowerCase())) &&
      agent.at(-1) === ')'
    );
  }

  private async createUserAgents(): Promise<void> {
    try {
      for (const agent of userAgents) {
        const isValidUserAgent = this.validate(agent);

        if (isValidUserAgent) {
          await this.userAgentRepository.upsert(
            { agent },
            {
              conflictPaths: ['agent'],
              skipUpdateIfNoValuesChanged: true,
              upsertType: 'on-duplicate-key-update',
            },
          );
        }
      }
    } catch (error) {
      this.loggerService.error(error, `Run user agents types seeder error`);
    }
  }

  async drop(): Promise<void> {}
}
