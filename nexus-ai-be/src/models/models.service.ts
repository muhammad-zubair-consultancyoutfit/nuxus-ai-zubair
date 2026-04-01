import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { AIModel, AIModelDocument } from './schemas/model.schema';
import { AIModelResponseDto, GetModelsQueryDto } from './dto/model.dto';

@Injectable()
export class ModelsService {
  constructor(
    @InjectModel(AIModel.name) private modelModel: Model<AIModelDocument>,
  ) {}

  async findAll(query: GetModelsQueryDto): Promise<AIModelResponseDto[]> {
    const filter: Record<string, unknown> = { isActive: true };

    if (query.provider) {
      filter.provider = query.provider;
    }

    if (query.featured) {
      filter.isFeatured = true;
    }

    if (query.trending) {
      filter.isTrending = true;
    }

    if (query.search) {
      filter.$or = [
        { name: { $regex: query.search, $options: 'i' } },
        { description: { $regex: query.search, $options: 'i' } },
        { provider: { $regex: query.search, $options: 'i' } },
      ];
    }

    const limit = query.limit || 20;
    const offset = query.offset || 0;

    const models = await this.modelModel
      .find(filter)
      .sort({ isFeatured: -1, rating: -1 })
      .skip(offset)
      .limit(limit);

    return models.map((model) => this.toResponseDto(model));
  }

  async getFeatured(): Promise<AIModelResponseDto[]> {
    const models = await this.modelModel
      .find({ isActive: true, isFeatured: true })
      .sort({ rating: -1 });

    return models.map((model) => this.toResponseDto(model));
  }

  async getTrending(): Promise<AIModelResponseDto[]> {
    const models = await this.modelModel
      .find({ isActive: true, isTrending: true })
      .sort({ rating: -1 })
      .limit(10);

    return models.map((model) => this.toResponseDto(model));
  }

  async getByProvider(provider: string): Promise<AIModelResponseDto[]> {
    const models = await this.modelModel
      .find({ isActive: true, provider: provider.toLowerCase() })
      .sort({ rating: -1 });

    return models.map((model) => this.toResponseDto(model));
  }

  async getById(id: string): Promise<AIModelResponseDto | null> {
    const model = await this.modelModel.findById(new Types.ObjectId(id));

    if (!model) {
      return null;
    }

    return this.toResponseDto(model);
  }

  async getProviders(): Promise<string[]> {
    const providers = await this.modelModel.distinct('provider', { isActive: true });
    return providers.sort();
  }

  private toResponseDto(model: AIModelDocument): AIModelResponseDto {
    const modelObj = model.toObject ? model.toObject() : model;
    return {
      id: (model._id as Types.ObjectId).toString(),
      name: model.name,
      provider: model.provider,
      description: model.description,
      tags: model.tags,
      pricing: model.pricing,
      contextWindow: model.contextWindow,
      speed: model.speed,
      bestFor: model.bestFor,
      rating: model.rating,
      reviewCount: model.reviewCount,
      isNew: model.isNew,
      isFeatured: model.isFeatured,
      isTrending: model.isTrending,
      createdAt: modelObj.createdAt as Date,
      updatedAt: modelObj.updatedAt as Date,
    };
  }
}