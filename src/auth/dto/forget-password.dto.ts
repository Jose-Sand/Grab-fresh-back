import { IsEmail, IsString, MaxLength } from 'class-validator';

export class ForgetPasswordDto {
  @IsString()
  @IsEmail()
  email: string;
}

export class ChangePasswordDto {
  @IsString()
  @MaxLength(200)
  oldPassword: string;

  @IsString()
  @MaxLength(200)
  password: string;
}
