import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { z } from 'zod';
import { Roles } from '../auth/decorators.js';
import { SuperService } from './super.service.js';

const id = z.coerce.number().int().positive();
const status = z.object({ status: z.enum(['Active', 'Trial', 'Past due', 'Suspended']) });

@Roles('super_admin')
@Controller('super')
export class SuperController {
  constructor(private readonly svc: SuperService) {}

  @Get('overview')
  overview() {
    return this.svc.overview();
  }

  @Get('gyms')
  gyms() {
    return this.svc.listGyms();
  }

  @Get('gyms/:id')
  gym(@Param('id', { schema: id }) gymId: number) {
    return this.svc.gym(gymId);
  }

  @Patch('gyms/:id')
  setStatus(@Param('id', { schema: id }) gymId: number, @Body({ schema: status }) body: z.infer<typeof status>) {
    return this.svc.setStatus(gymId, body.status);
  }
}
