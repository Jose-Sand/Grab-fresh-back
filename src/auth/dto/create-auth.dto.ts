import { Transform } from 'class-transformer';
import { IsEmail, IsNumber, IsString, MaxLength } from 'class-validator';

export class CreateBaseAuthDto {
  @IsString()
  @IsEmail()
  @MaxLength(100)
  username: string;

  @IsString()
  @MaxLength(200)
  password: string;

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

  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  cityId: number;
}

export class CreateAuthDto extends CreateBaseAuthDto {
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  roleId: number = 1;
}
