import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type AIModelDocument = HydratedDocument<AIModel>;

@Schema({
  timestamps: true,
  versionKey: false,
})
export class AIModel {
  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, index: true })
  provider!: string;

  @Prop({ required: true })
  description!: string;

  @Prop({ type: [String], default: [] })
  tags!: string[];

  @Prop({
    type: {
      input: { type: Number, required: true },
      output: { type: Number, required: true },
      unit: { type: String, required: true },
    },
    required: true,
  })
  pricing!: {
    input: number;
    output: number;
    unit: string;
  };

  @Prop({ required: true })
  contextWindow!: string;

  @Prop({ enum: ['fast', 'medium', 'slow'], default: 'medium' })
  speed!: string;

  @Prop({ type: [String], default: [] })
  bestFor!: string[];

  @Prop({ default: 0 })
  rating!: number;

  @Prop({ default: 0 })
  reviewCount!: number;

  @Prop({ default: false })
  isNew!: boolean;

  @Prop({ default: false })
  isFeatured!: boolean;

  @Prop({ default: false })
  isTrending!: boolean;

  @Prop({ default: true })
  isActive!: boolean;
}

export const AIModelSchema = SchemaFactory.createForClass(AIModel);

// Indexes
AIModelSchema.index({ provider: 1 });
AIModelSchema.index({ isFeatured: 1 });
AIModelSchema.index({ isTrending: 1 });
AIModelSchema.index({ isNew: 1 });