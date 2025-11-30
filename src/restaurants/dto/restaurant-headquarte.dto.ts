import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class RestaurantHeadquarterUpdateDTO {
  @IsString()
  address: string;

  @IsString()
  phone: string;

  @IsString()
  managerName: string;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  cityId?: number;

  @IsString()
  isActive: 'true' | 'false';
}
