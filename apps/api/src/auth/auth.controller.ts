import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import {
  registerSchema,
  type RegisterInput,
  loginSchema,
  type LoginInput,
} from '@job-hunt-copilot/shared';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body({ schema: registerSchema }) body: RegisterInput) {
    return this.authService.register(body);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body({ schema: loginSchema }) body: LoginInput) {
    return this.authService.login(body);
  }
}
