import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
import { GuestSession, GuestSessionDocument } from './schemas/guest-session.schema';
import { CreateGuestSessionDto, UpdateGuestSessionDto, GuestSessionResponseDto } from './dto/session.dto';

@Injectable()
export class SessionService {
  constructor(
    @InjectModel(GuestSession.name)
    private guestSessionModel: Model<GuestSessionDocument>,
  ) {}

  async createGuestSession(
    dto: CreateGuestSessionDto,
  ): Promise<GuestSessionResponseDto> {
    const sessionId = uuidv4();

    // Session expires in 30 days
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    const session = await this.guestSessionModel.create({
      sessionId,
      data: dto.initialData || {},
      expiresAt,
    });

    return {
      sessionId: session.sessionId,
      data: session.data,
      expiresAt: session.expiresAt,
    };
  }

  async getGuestSession(sessionId: string): Promise<GuestSessionResponseDto | null> {
    const session = await this.guestSessionModel.findOne({ sessionId });

    if (!session) {
      return null;
    }

    return {
      sessionId: session.sessionId,
      data: session.data,
      expiresAt: session.expiresAt,
    };
  }

  async updateGuestSession(
    sessionId: string,
    dto: UpdateGuestSessionDto,
  ): Promise<GuestSessionResponseDto | null> {
    const session = await this.guestSessionModel.findOneAndUpdate(
      { sessionId },
      { $set: { [`data.${dto.key}`]: dto.value } },
      { new: true },
    );

    if (!session) {
      return null;
    }

    return {
      sessionId: session.sessionId,
      data: session.data,
      expiresAt: session.expiresAt,
    };
  }

  async deleteGuestSession(sessionId: string): Promise<void> {
    await this.guestSessionModel.deleteOne({ sessionId });
  }

  async getGuestSessionData(
    sessionId: string,
  ): Promise<Record<string, unknown> | null> {
    const session = await this.guestSessionModel.findOne({ sessionId });

    if (!session) {
      return null;
    }

    return session.data;
  }

  async mergeSessionData(sessionId: string): Promise<Record<string, unknown>> {
    const session = await this.guestSessionModel.findOne({ sessionId });

    if (!session) {
      return {};
    }

    const data = session.data;

    // Delete the guest session after merge
    await this.deleteGuestSession(sessionId);

    return data;
  }
}