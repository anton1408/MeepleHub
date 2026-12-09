import { ConflictException, UnauthorizedException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import * as argon2 from 'argon2';
import { Prisma } from '../generated/prisma/client.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registrationData: RegisterDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: registrationData.email },
    });

    if (user) {
      throw new ConflictException(`User with email ${registrationData.email} already exists`);
    }

    const passwordHash = await argon2.hash(registrationData.password);

    try {
      return await this.prisma.user.create({
        data: {
          email: registrationData.email,
          name: registrationData.name,
          passwordHash,
          bggUsername: registrationData.bggUsername,
        },
        select: {
          id: true,
          email: true,
          name: true,
          bggUsername: true,
          createdAt: true,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException(`User with email ${registrationData.email} already exists`);
      }

      throw error;
    }
  }

  async login(loginData: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: loginData.email },
      select: {
        id: true,
        name: true,
        bggUsername: true,
        email: true,
        passwordHash: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException(`Invalid email or password`);
    }

    const isPasswordValid = await argon2.verify(user.passwordHash, loginData.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
    });

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        bggUsername: user.bggUsername,
        createdAt: user.createdAt,
      },
    };
  }

  async getUserProfileById(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        bggUsername: true,
        email: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid user');
    }

    return user;
  }
}
