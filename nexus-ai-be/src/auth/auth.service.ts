import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';
import { Response, Request } from 'express';
import { UsersService } from '../users/users.service';
import { RefreshToken, RefreshTokenDocument } from './schemas/refresh-token.schema';
import { SignupDto, LoginDto, AuthResponseDto } from './dto/auth.dto';
import { JwtPayload } from '../config/jwt.config';

interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
    @InjectModel(RefreshToken.name)
    private refreshTokenModel: Model<RefreshTokenDocument>,
  ) {}

  async signup(
    signupDto: SignupDto,
    sessionId: string | undefined,
    res: Response,
  ): Promise<AuthResponseDto> {
    const user = await this.usersService.create(signupDto);

    // Generate tokens
    const { accessToken, refreshToken } = await this.generateTokenPair(
      user._id.toString(),
      user.email,
    );

    // Store refresh token in DB
    await this.storeRefreshToken(user._id.toString(), refreshToken);

    // Merge guest session if provided
    if (sessionId) {
      await this.usersService.addGuestSession(user._id.toString(), sessionId);
    }

    // Update last login
    await this.usersService.updateLastLogin(user._id.toString());

    // Set cookies
    this.setAuthCookies(res, accessToken, refreshToken);

    return {
      message: 'User registered successfully',
      user: {
        id: user._id.toString(),
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  }

  async login(
    loginDto: LoginDto,
    sessionId: string | undefined,
    res: Response,
  ): Promise<AuthResponseDto> {
    const user = await this.usersService.findByEmail(loginDto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await this.usersService.validatePassword(
      loginDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Generate tokens
    const { accessToken, refreshToken } = await this.generateTokenPair(
      user._id.toString(),
      user.email,
    );

    // Store refresh token in DB
    await this.storeRefreshToken(user._id.toString(), refreshToken);

    // Merge guest session if provided
    if (sessionId) {
      await this.usersService.addGuestSession(user._id.toString(), sessionId);
    }

    // Update last login
    await this.usersService.updateLastLogin(user._id.toString());

    // Set cookies
    this.setAuthCookies(res, accessToken, refreshToken);

    return {
      message: 'Login successful',
      user: {
        id: user._id.toString(),
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  }

  async logout(userId: string, res: Response): Promise<void> {
    // Clear refresh token from DB
    await this.refreshTokenModel.deleteMany({ userId });

    // Clear cookies
    this.clearAuthCookies(res);
  }

  async refreshToken(userId: string, res: Response): Promise<{ accessToken: string }> {
    const user = await this.usersService.findById(userId);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const { accessToken, refreshToken } = await this.generateTokenPair(
      user._id.toString(),
      user.email,
    );

    // Store new refresh token
    await this.storeRefreshToken(user._id.toString(), refreshToken);

    // Set new cookies
    this.setAuthCookies(res, accessToken, refreshToken);

    return { accessToken };
  }

  private async generateTokenPair(userId: string, email: string): Promise<TokenPair> {
    const payload: JwtPayload = {
      sub: userId,
      email,
    };

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: this.configService.get('JWT_ACCESS_EXPIRATION', '15m'),
    });

    const tokenId = crypto.randomUUID();
    const refreshToken = this.jwtService.sign(
      { sub: userId, tokenId },
      {
        secret: this.configService.get(
          'JWT_REFRESH_SECRET',
          'your-super-secret-refresh-key-change-in-production',
        ),
        expiresIn: this.configService.get('JWT_REFRESH_EXPIRATION', '7d'),
      },
    );

    return { accessToken, refreshToken };
  }

  private async storeRefreshToken(
    userId: string,
    refreshToken: string,
  ): Promise<void> {
    const hashedToken = await bcrypt.hash(refreshToken, 10);
    const tokenId = crypto.randomUUID();

    // Calculate expiration (7 days by default)
    const expiresAt = new Date();
    expiresAt.setDate(
      expiresAt.getDate() +
        parseInt(this.configService.get('JWT_REFRESH_EXPIRATION_DAYS', '7')),
    );

    // Delete existing refresh tokens for this user (one active session per user)
    await this.refreshTokenModel.deleteMany({ userId });

    // Create new refresh token
    await this.refreshTokenModel.create({
      userId,
      tokenId,
      hashedToken,
      expiresAt,
    });
  }

  private setAuthCookies(
    res: Response,
    accessToken: string,
    refreshToken: string,
  ): void {
    const isProduction = this.configService.get('NODE_ENV') === 'production';

    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000, // 15 minutes
      path: '/',
    });

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: '/',
    });
  }

  private clearAuthCookies(res: Response): void {
    res.clearCookie('accessToken', { path: '/' });
    res.clearCookie('refreshToken', { path: '/' });
  }
}