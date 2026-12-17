import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { z } from 'zod';
import { AuthService } from './auth.service.js';
import { CurrentUser, Public, Roles } from './decorators.js';
import type { AuthUser } from './auth.types.js';

const phone = z
  .string()
  .transform((s) => s.replace(/[\s-]/g, ''))
  .pipe(z.string().regex(/^\+(91\d{10}|971\d{8,9})$/, 'Enter a valid Indian (+91) or UAE (+971) mobile number'));

const requestSchema = z.object({ phone });
const verifySchema = z.object({ phone, code: z.string().regex(/^\d{6}$/, 'The code has 6 digits') });
const createGymSchema = z.object({
  gymName: z.string().trim().min(2).max(120),
  ownerName: z.string().trim().min(2).max(120),
  city: z.string().trim().min(2).max(80),
  country: z.enum(['India', 'UAE']),
});

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Post('otp/request')
  @HttpCode(200)
  request(@Body({ schema: requestSchema }) body: z.infer<typeof requestSchema>) {
    return this.auth.requestOtp(body.phone);
  }

  @Public()
  @Post('otp/verify')
  @HttpCode(200)
  verify(@Body({ schema: verifySchema }) body: z.infer<typeof verifySchema>) {
    return this.auth.verifyOtp(body.phone, body.code);
  }

  @Get('me')
  me(@CurrentUser() user: AuthUser) {
    return this.auth.profile(user.id);
  }

  @Roles('owner')
  @Post('gym')
  createGym(@CurrentUser() user: AuthUser, @Body({ schema: createGymSchema }) body: z.infer<typeof createGymSchema>) {
    return this.auth.createGym(user.id, body);
  }
}
