import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { createObserveModule } from '@nestjs/observe';
import { z } from 'zod';
import { AppController } from './app.controller.js';
import { AuthModule } from './auth/auth.module.js';
import { DbModule } from './db/db.module.js';
import { GymModule } from './gym/gym.module.js';
import { SuperModule } from './super/super.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: z.object({
        DATABASE_URL: z.string().min(1),
        JWT_SECRET: z.string().min(32),
        PORT: z.coerce.number().default(3000),
      }),
    }),
    // Sends nothing until OBSERVE_APP_KEY is set (see AGENTS.md).
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'uplift-api',
    }),
    DbModule,
    AuthModule,
    GymModule,
    SuperModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
