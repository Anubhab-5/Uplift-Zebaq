import { StandardSchemaValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { instrument: ObserveInstrument });
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  // The Expo web app runs on another port during development.
  app.enableCors({
    origin: (process.env.CORS_ORIGINS ?? 'http://localhost:8081').split(','),
    allowedHeaders: ['Content-Type', 'Authorization', 'x-gym-id'],
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  });
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
