import { ConfigService } from '@nestjs/config';
import { JwtModuleOptions } from '@nestjs/jwt';

export const getJwtConfig = (
  configService: ConfigService,
): JwtModuleOptions => {
  return {
    secret: configService.get<string>(
      'JWT_ACCESS_SECRET',
      'your-super-secret-access-key-change-in-production',
    ),
    signOptions: {
      expiresIn: '15m',
    },
  };
};

export interface JwtPayload {
  sub: string;
  email: string;
  sessionId?: string;
}

export interface RefreshTokenPayload {
  sub: string;
  tokenId: string;
}