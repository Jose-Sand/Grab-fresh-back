import {
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class PaginationDto {
  @IsOptional()
  @IsPositive()
  @Transform(({ value }) => parseInt(value))
  limit?: number;

  @IsOptional()
  @Min(0)
  @Type(() => Number)
  offset?: number;
}

export class CompletePaginationDto {
  @IsOptional()
  @IsPositive()
  @Type(() => Number)
  userId?: number;

  @IsOptional()
  @IsPositive()
  @Type(() => Number)
  pageSize?: number;

  @IsOptional()
  @IsPositive()
  @Type(() => Number)
  currentPage: number;

  @IsOptional()
  @IsString()
  orderBy: string;

  @IsOptional()
  @IsString()
  search: string;

  @IsOptional()
  @IsString()
  orderDirection: string;

  @Transform(({ value }) => parseInt(value))
  @IsOptional()
  @IsNumber()
  estudianteId?: number;
}
