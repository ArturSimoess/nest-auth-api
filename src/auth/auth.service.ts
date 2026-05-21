import { PrismaService } from '../prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import type { LoginDto, RegisterDto, ChangePasswordDto } from './dtos/auth';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prismaService: PrismaService,
    private jwtService: JwtService,
  ) {}

  // Login method
  async login(data: LoginDto) {
    const user = await this.prismaService.user.findUnique({
      where: {
        email: data.username,
      },
    });

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const token = this.jwtService.sign({ email: user.email });

    return {
      ...user,
      token,
    };
  }

  // Register method
  async register(data: RegisterDto) {
    const existingUser = await this.prismaService.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingUser) {
      throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.prismaService.user.create({
      data: {
        ...data,
        password: hashedPassword,
      },
    });

    return {
      username: user.name,
      email: user.email,
    };
  }

  // Change password method
  async changePassword(data: ChangePasswordDto): Promise<void> {
    const user = await this.prismaService.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new Error('User not found');
    }

    const hashedPassword = await bcrypt.hash(data.newPassword, 10);

    await this.prismaService.user.update({
      where: { email: data.email },
      data: { password: hashedPassword },
    });
  }
}
