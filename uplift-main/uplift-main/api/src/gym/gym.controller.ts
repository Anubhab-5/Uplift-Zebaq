import { Body, Controller, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { z } from 'zod';
import { GymId, Roles } from '../auth/decorators.js';
import { GymService } from './gym.service.js';

const id = z.coerce.number().int().positive();
const method = z.enum(['UPI AutoPay', 'UPI', 'Card', 'Cash']);
const phone = z
  .string()
  .transform((s) => s.replace(/[\s-]/g, ''))
  .pipe(z.string().regex(/^\+(91\d{10}|971\d{8,9})$/, 'Enter a valid +91 or +971 mobile number'));

const listQuery = z.object({
  q: z.string().trim().max(60).optional(),
  status: z.enum(['Active', 'Due soon', 'Overdue', 'Expired', 'Frozen']).optional(),
});
const addMember = z.object({
  name: z.string().trim().min(2).max(120),
  phone,
  planId: z.number().int().positive(),
  autopay: z.boolean().default(false),
  method: method.default('Cash'),
  trainer: z.string().trim().max(80).optional(),
  goal: z.string().trim().max(80).optional(),
});
const patchMember = z.object({
  frozen: z.boolean().optional(),
  autopay: z.boolean().optional(),
  trainer: z.string().trim().max(80).optional(),
  goal: z.string().trim().max(80).optional(),
  planId: z.number().int().positive().optional(),
});
const renew = z.object({ method: method.default('Cash') });
const checkin = z.object({ memberId: z.number().int().positive() });
const newPlan = z.object({
  name: z.string().trim().min(2).max(80),
  price: z.number().int().positive(),
  durationDays: z.number().int().min(1).max(730),
  durationLabel: z.string().trim().min(1).max(40),
});
const newExpense = z.object({ label: z.string().trim().min(2).max(80), amount: z.number().int().positive() });
const toggle = z.object({ enabled: z.boolean() });
const newProduct = z.object({
  name: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(40),
  price: z.number().int().positive(),
  stock: z.number().int().min(0),
});

@Roles('owner', 'staff', 'super_admin')
@Controller('gym')
export class GymController {
  constructor(private readonly gyms: GymService) {}

  @Get()
  gym(@GymId() gymId: number) {
    return this.gyms.gym(gymId);
  }

  @Get('dashboard')
  dashboard(@GymId() gymId: number) {
    return this.gyms.dashboard(gymId);
  }

  @Get('members')
  members(@GymId() gymId: number, @Query({ schema: listQuery }) q: z.infer<typeof listQuery>) {
    return this.gyms.listMembers(gymId, q.q, q.status);
  }

  @Get('members/search')
  search(@GymId() gymId: number, @Query('q', { schema: z.string().trim().min(1).max(60) }) q: string) {
    return this.gyms.searchForCheckin(gymId, q);
  }

  @Get('members/:id')
  member(@GymId() gymId: number, @Param('id', { schema: id }) memberId: number) {
    return this.gyms.member(gymId, memberId);
  }

  @Post('members')
  addMember(@GymId() gymId: number, @Body({ schema: addMember }) body: z.infer<typeof addMember>) {
    return this.gyms.addMember(gymId, body);
  }

  @Patch('members/:id')
  updateMember(@GymId() gymId: number, @Param('id', { schema: id }) memberId: number, @Body({ schema: patchMember }) body: z.infer<typeof patchMember>) {
    return this.gyms.updateMember(gymId, memberId, body);
  }

  @Post('members/:id/renew')
  @HttpCode(200)
  renew(@GymId() gymId: number, @Param('id', { schema: id }) memberId: number, @Body({ schema: renew }) body: z.infer<typeof renew>) {
    return this.gyms.renew(gymId, memberId, body.method);
  }

  @Post('checkins')
  checkIn(@GymId() gymId: number, @Body({ schema: checkin }) body: z.infer<typeof checkin>) {
    return this.gyms.checkIn(gymId, body.memberId);
  }

  @Get('checkins/today')
  recentCheckins(@GymId() gymId: number) {
    return this.gyms.recentCheckins(gymId);
  }

  @Get('plans')
  plans(@GymId() gymId: number) {
    return this.gyms.listPlans(gymId);
  }

  @Roles('owner', 'super_admin')
  @Post('plans')
  createPlan(@GymId() gymId: number, @Body({ schema: newPlan }) body: z.infer<typeof newPlan>) {
    return this.gyms.createPlan(gymId, body);
  }

  @Get('payments')
  payments(@GymId() gymId: number) {
    return this.gyms.listPayments(gymId);
  }

  @Roles('owner', 'super_admin')
  @Get('accounts')
  accounts(@GymId() gymId: number) {
    return this.gyms.accounts(gymId);
  }

  @Roles('owner', 'super_admin')
  @Post('expenses')
  addExpense(@GymId() gymId: number, @Body({ schema: newExpense }) body: z.infer<typeof newExpense>) {
    return this.gyms.addExpense(gymId, body);
  }

  @Get('automations')
  automations(@GymId() gymId: number) {
    return this.gyms.listAutomations(gymId);
  }

  @Roles('owner', 'super_admin')
  @Patch('automations/:id')
  setAutomation(@GymId() gymId: number, @Param('id', { schema: id }) autoId: number, @Body({ schema: toggle }) body: z.infer<typeof toggle>) {
    return this.gyms.setAutomation(gymId, autoId, body.enabled);
  }

  @Get('products')
  products(@GymId() gymId: number) {
    return this.gyms.listProducts(gymId);
  }

  @Roles('owner', 'super_admin')
  @Post('products')
  addProduct(@GymId() gymId: number, @Body({ schema: newProduct }) body: z.infer<typeof newProduct>) {
    return this.gyms.addProduct(gymId, body);
  }
}
