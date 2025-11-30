import { IsString, MaxLength } from 'class-validator';

export class UpdateAuthDto {
  @IsString()
  @MaxLength(100)
  name: string;

  @IsString()
  @MaxLength(100)
  lastName: string;

  @IsString()
  @MaxLength(100)
  phone: string;

  @IsString()
  @MaxLength(100)
  address: string;
}
