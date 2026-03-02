import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { Repository } from 'typeorm';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { DatabaseConnectionNames } from 'src/libs/constants';
import { Token } from 'src/database/entities';
import { AuthService } from 'src/app/cdn/service/auth/auth.service';

@Injectable()
export class TokenSeeder implements Seeder {
  constructor(
    @InjectRepository(Token, DatabaseConnectionNames.CDN)
    private readonly tokenRepository: Repository<Token>,
    private readonly loggerService: ConsoleLoggerService,
    private readonly authService: AuthService,
  ) {}

  async seed(): Promise<void> {
    try {
      const count = await this.tokenRepository.count();

      if (!count) {
        const token = await this.authService.auth();
        await this.tokenRepository.save({ token });
      }
    } catch (error) {
      this.loggerService.error(error, error?.trace, error?.context);
    }
  }

  async drop(): Promise<void> {}
}
