import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { CreateUserDto, UserResponseDto } from './dto/user.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<UserDocument> {
    const existingUser = await this.userModel.findOne({
      email: createUserDto.email.toLowerCase(),
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 12);

    const user = new this.userModel({
      ...createUserDto,
      email: createUserDto.email.toLowerCase(),
      password: hashedPassword,
    });

    return user.save() as Promise<UserDocument>;
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email: email.toLowerCase() }).select('+password') as Promise<UserDocument | null>;
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(new Types.ObjectId(id)) as Promise<UserDocument | null>;
  }

  async updateLastLogin(userId: string): Promise<void> {
    await this.userModel.findByIdAndUpdate(new Types.ObjectId(userId), {
      lastLoginAt: new Date(),
    });
  }

  async addGuestSession(userId: string, sessionId: string): Promise<void> {
    await this.userModel.findByIdAndUpdate(new Types.ObjectId(userId), {
      $addToSet: { guestSessionIds: sessionId },
    });
  }

  async removeGuestSessions(userId: string, sessionIds: string[]): Promise<void> {
    await this.userModel.findByIdAndUpdate(new Types.ObjectId(userId), {
      $pull: { guestSessionIds: { $in: sessionIds } },
    });
  }

  async validatePassword(
    plainPassword: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  toResponseDto(user: UserDocument): UserResponseDto {
    const userObj = user.toObject ? user.toObject() : user;
    return {
      id: (user._id as Types.ObjectId).toString(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      isActive: user.isActive,
      lastLoginAt: user.lastLoginAt,
      createdAt: userObj.createdAt as Date,
      updatedAt: userObj.updatedAt as Date,
    };
  }
}