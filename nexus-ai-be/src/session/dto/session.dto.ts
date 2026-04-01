import { IsString, IsOptional, IsObject } from 'class-validator';

export class CreateGuestSessionDto {
  @IsOptional()
  @IsObject()
  initialData?: Record<string, unknown>;
}

export class UpdateGuestSessionDto {
  @IsString()
  key!: string;

  @IsObject()
  value!: unknown;
}

export class MergeSessionDto {
  @IsString()
  sessionId!: string;
}

export class GuestSessionResponseDto {
  sessionId!: string;
  data!: Record<string, unknown>;
  expiresAt!: Date;
}

export class MergeSessionResponseDto {
  message!: string;
  mergedData!: Record<string, unknown>;
}