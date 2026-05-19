import { Injectable } from '@nestjs/common';
import type { LoginDto, RegisterDto } from './dtos/auth';

@Injectable()
export class AuthService {
  async login(data: LoginDto) {
    console.log({ data });
    return 'login';
  }

  async register(data: RegisterDto) {
    console.log({ data });
    return 'register';
  }
}
