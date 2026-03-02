import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { SearchCombinationsProcessed, WorkLogs } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/core/constants';
import { Repository } from 'typeorm';

@Injectable()
export class ParserManagerService {
  constructor(
    @InjectRepository(SearchCombinationsProcessed, DatabaseConnectionNames.LOCATIONS)
    private searchCombinationsProcessedRepository: Repository<SearchCombinationsProcessed>,
  ) {}

  private getAlphabet() {
    return [
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
      'g',
      'h',
      'i',
      'j',
      'k',
      'l',
      'm',
      'n',
      'o',
      'p',
      'q',
      'r',
      's',
      't',
      'u',
      'v',
      'w',
      'x',
      'y',
      'z',
    ];
  }

  private generateLetterCombinations(letters: string[], deep: number) {
    const combinations: string[] = [];

    function generate(prefix, level) {
      if (level === 0) {
        combinations.push(prefix);
        return;
      }
      for (let i = 0; i < letters.length; i++) {
        generate(prefix + letters[i], level - 1);
      }
    }

    generate('', deep);

    return combinations;
  }

  async saveSearchCombinations(workLogs: WorkLogs) {
    const letters = this.getAlphabet();

    const deep = 2; // 'aa', 'ab'

    const combinations = this.generateLetterCombinations(letters, deep);

    const mergeCombinations = [...letters, ...combinations].sort(() => Math.random() - 0.5);

    for (const combination of mergeCombinations) {
      const existCombination = await this.searchCombinationsProcessedRepository.findOne({
        where: { prefix: combination, workLogs: { id: workLogs.id } },
        relations: { workLogs: true },
      });
      if (!existCombination) {
        await this.searchCombinationsProcessedRepository.save({ workLogs, prefix: combination });
      }
    }
  }

  async setSearchCombinationComplete(id: number) {
    return this.searchCombinationsProcessedRepository.save({ id, isComplete: true });
  }

  @Cron(CronExpression.EVERY_12_HOURS)
  async autoClearingOutdatedSearchCombinations() {
    const limitCountToDelete = 100000;

    const condition = { isComplete: true };
    const count = await this.searchCombinationsProcessedRepository.countBy(condition);

    if (count > limitCountToDelete) {
      await this.searchCombinationsProcessedRepository.delete(condition);
    }
  }
}
