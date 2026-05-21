import { Controller, Body, Post, Patch } from '@nestjs/common';
import type { ChangePasswordDto, LoginDto, RegisterDto } from './dtos/auth';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Login endpoint
  @Post('login')
  async login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }

  // Register endpoint
  @Post('register')
  async register(@Body() body: RegisterDto) {
    return this.authService.register(body);
  }

  // Change password endpoint
  @Patch('change-password')
  async changePassword(@Body() body: ChangePasswordDto): Promise<void> {
    await this.authService.changePassword(body);
  }
}
