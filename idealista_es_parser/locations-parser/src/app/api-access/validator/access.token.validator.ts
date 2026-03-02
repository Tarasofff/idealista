import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { IdealistaAuthorizationData } from 'src/libs/types';

export class ApiAccessTokenValidator {
  constructor(data: IdealistaAuthorizationData) {
    this.access_token = data?.access_token;
    this.expires_in = data?.expires_in;
  }

  @IsNotEmpty()
  @IsString()
  access_token: string;

  @IsNotEmpty()
  @IsNumber()
  expires_in: number;
}
