import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types, Document } from 'mongoose';

export interface RefreshTokenDocument extends Document, RefreshToken {
  _id: Types.ObjectId;
}

@Schema({
  timestamps: true,
  versionKey: false,
})
export class RefreshToken {
  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  userId!: Types.ObjectId;

  @Prop({ required: true, unique: true })
  tokenId!: string;

  @Prop({ required: true })
  hashedToken!: string;

  @Prop({ required: true })
  expiresAt!: Date;

  @Prop({ default: false })
  isRevoked!: boolean;
}

export const RefreshTokenSchema = SchemaFactory.createForClass(RefreshToken);

// Index for token lookups
RefreshTokenSchema.index({ tokenId: 1 }, { unique: true });
RefreshTokenSchema.index({ userId: 1 });
RefreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });