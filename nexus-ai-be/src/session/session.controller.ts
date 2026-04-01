import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  Res,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { SessionService } from './session.service';
import { CreateGuestSessionDto, UpdateGuestSessionDto } from './dto/session.dto';
import { Public } from '../common/decorators';

@Controller('session')
export class SessionController {
  constructor(private readonly sessionService: SessionService) {}

  @Public()
  @Post('guest')
  async createGuestSession(
    @Body() dto: CreateGuestSessionDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const session = await this.sessionService.createGuestSession(dto);

    // Set guest session cookie
    res.cookie('guestSessionId', session.sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      path: '/',
    });

    return session;
  }

  @Public()
  @Get('guest')
  async getGuestSession(@Req() req: Request) {
    const sessionId = req.cookies?.['guestSessionId'];

    if (!sessionId) {
      return { sessionId: null, data: {} };
    }

    const session = await this.sessionService.getGuestSession(sessionId);

    if (!session) {
      return { sessionId: null, data: {} };
    }

    return session;
  }

  @Post('update')
  @HttpCode(HttpStatus.OK)
  async updateGuestSession(
    @Body() dto: UpdateGuestSessionDto,
    @Req() req: Request,
  ) {
    const sessionId = req.cookies?.['guestSessionId'];

    if (!sessionId) {
      return { message: 'No guest session found' };
    }

    return this.sessionService.updateGuestSession(sessionId, dto);
  }

  @Public()
  @Post('merge')
  @HttpCode(HttpStatus.OK)
  async mergeSession(@Body('sessionId') sessionId: string) {
    const data = await this.sessionService.mergeSessionData(sessionId);
    return {
      message: 'Session merged successfully',
      mergedData: data,
    };
  }
}