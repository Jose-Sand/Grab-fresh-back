import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreatePackDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @Type(() => Number)
  @IsNumber()
  price: number;

  @Type(() => Number)
  @IsNumber()
  fullPrice: number;

  @IsString()
  timeRange: string;

  @Type(() => Number)
  @IsNumber()
  restaurantId: number;

  @IsString()
  date: Date;
}
