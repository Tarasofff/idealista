import { IsBoolean, IsNotEmpty } from 'class-validator';

export class ApiResponseLocationsValidator {
  constructor(divisible: boolean) {
    this.divisible = divisible;
  }

  @IsNotEmpty()
  @IsBoolean()
  divisible: boolean;
}
