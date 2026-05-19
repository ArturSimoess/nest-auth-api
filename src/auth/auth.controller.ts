import { Controller, Body, Post } from '@nestjs/common';
import type { LoginDto, RegisterDto } from './dtos/auth';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Login endpoint
  @Post('login')
  async login(@Body() body: LoginDto) {
    await this.authService.login(body);

    return body;
  }

  // Register endpoint
  @Post('register')
  async register(@Body() body: RegisterDto) {
    await this.authService.register(body);

    return body;
  }
}
