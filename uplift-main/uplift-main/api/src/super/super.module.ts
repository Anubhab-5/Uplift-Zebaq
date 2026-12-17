import { Module } from '@nestjs/common';
import { SuperController } from './super.controller.js';
import { SuperService } from './super.service.js';

@Module({ controllers: [SuperController], providers: [SuperService] })
export class SuperModule {}
