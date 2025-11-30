import { IsString } from 'class-validator';

export class CreateEmailServerDto {
  @IsString()
  to: string;

  @IsString()
  subject: string;

  @IsString()
  text: string;
}
