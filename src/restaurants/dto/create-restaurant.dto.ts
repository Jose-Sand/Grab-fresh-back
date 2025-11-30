import { Type } from 'class-transformer';
import { IsNumber, IsString } from 'class-validator';

export class CreateRestaurantDto {
  @IsString()
  name: string;

  @IsString()
  nit: string;

  @Type(() => Number)
  @IsNumber()
  foodTypeId: number;
}
