import { IsString, IsNumber, IsBoolean, IsOptional, IsArray, Min, Max } from 'class-validator';

export class AIModelResponseDto {
  id!: string;
  name!: string;
  provider!: string;
  description!: string;
  tags!: string[];
  pricing!: {
    input: number;
    output: number;
    unit: string;
  };
  contextWindow!: string;
  speed!: string;
  bestFor!: string[];
  rating!: number;
  reviewCount!: number;
  isNew!: boolean;
  isFeatured!: boolean;
  isTrending!: boolean;
  createdAt!: Date;
  updatedAt!: Date;
}

export class GetModelsQueryDto {
  @IsOptional()
  @IsString()
  provider?: string;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @IsOptional()
  @IsBoolean()
  trending?: boolean;

  @IsOptional()
  @IsNumber()
  @Min(1)
  limit?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  offset?: number;
}

export class GetModelsByProviderDto {
  @IsString()
  provider!: string;
}