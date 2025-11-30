import { IsNumber, IsString, MaxLength } from 'class-validator';
import { CreateBaseAuthDto } from './create-auth.dto';
import { Transform } from 'class-transformer';

export class CreateRestaurantDTO extends CreateBaseAuthDto {
  @IsString()
  @MaxLength(50)
  restaurantName: string;

  @IsString()
  @MaxLength(100)
  nit: string;

  @IsNumber()
  foodTypeId: number;

  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  roleId: number = 2;

  @IsString()
  @MaxLength(150)
  restaurantAddress: string;

  @IsString()
  @MaxLength(50)
  restaurantPhone: string;

  @IsString()
  @MaxLength(50)
  managerName: string;

  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  restaurantCityId: number;
}
