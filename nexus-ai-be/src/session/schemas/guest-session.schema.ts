import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types, Document } from 'mongoose';

export type GuestSessionDocument = HydratedDocument<GuestSession>;

@Schema({
  timestamps: true,
  versionKey: false,
})
export class GuestSession {
  @Prop({ required: true, unique: true })
  sessionId!: string;

  @Prop({ type: Object, default: {} })
  data!: Record<string, unknown>;

  @Prop({ required: true })
  expiresAt!: Date;
}

export const GuestSessionSchema = SchemaFactory.createForClass(GuestSession);

// Index for session lookups
GuestSessionSchema.index({ sessionId: 1 }, { unique: true });
GuestSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });