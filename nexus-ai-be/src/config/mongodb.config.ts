import { MongooseModuleOptions } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';

export const getMongoConfig = (
  configService: ConfigService,
): MongooseModuleOptions => {
  const uri = configService.get<string>('MONGODB_URI', 'mongodb://localhost:27017/nexus-ai');

  return {
    uri,
    connectionFactory: (connection) => {
      connection.on('connected', () => {
        console.log('📦 MongoDB connected successfully');
      });
      connection.on('error', (error: Error) => {
        console.error('❌ MongoDB connection error:', error);
      });
      return connection;
    },
  };
};