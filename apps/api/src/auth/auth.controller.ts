import { Body, Controller, Post } from '@nestjs/common';
import { registerSchema, type RegisterInput } from '@job-hunt-copilot/shared';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body({ schema: registerSchema }) body: RegisterInput) {
    return this.authService.register(body);
  }
}
