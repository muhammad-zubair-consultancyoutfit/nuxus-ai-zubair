import { Controller, Get, Param, Query } from '@nestjs/common';
import { ModelsService } from './models.service';
import { GetModelsQueryDto } from './dto/model.dto';
import { Public } from '../common/decorators';

@Controller('models')
export class ModelsController {
  constructor(private readonly modelsService: ModelsService) {}

  @Public()
  @Get()
  async findAll(@Query() query: GetModelsQueryDto) {
    return this.modelsService.findAll(query);
  }

  @Public()
  @Get('featured')
  async getFeatured() {
    return this.modelsService.getFeatured();
  }

  @Public()
  @Get('trending')
  async getTrending() {
    return this.modelsService.getTrending();
  }

  @Public()
  @Get('providers')
  async getProviders() {
    return this.modelsService.getProviders();
  }

  @Public()
  @Get('provider/:provider')
  async getByProvider(@Param('provider') provider: string) {
    return this.modelsService.getByProvider(provider);
  }

  @Public()
  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.modelsService.getById(id);
  }
}