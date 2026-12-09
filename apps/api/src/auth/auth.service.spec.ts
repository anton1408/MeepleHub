import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, type TestingModule } from '@nestjs/testing';
import * as argon2 from 'argon2';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AuthService } from './auth.service.js';

describe('AuthService', () => {
  let service: AuthService;
  let testingModule: TestingModule;

  const prismaMock = {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
  };

  const jwtServiceMock = {
    signAsync: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    testingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
        {
          provide: JwtService,
          useValue: jwtServiceMock,
        },
      ],
    }).compile();

    service = testingModule.get<AuthService>(AuthService);
  });

  describe('register', () => {
    it('throws ConflictException when the email is already registered', async () => {
      const validRegistrationData = {
        email: 'anton@example.com',
        name: 'Anton',
        password: 'safePassword123',
        confirmPassword: 'safePassword123',
      };

      prismaMock.user.findUnique.mockResolvedValueOnce({ email: 'anton@example.com' });

      await expect(service.register(validRegistrationData)).rejects.toThrow(ConflictException);

      expect(prismaMock.user.findUnique).toHaveBeenCalledWith({
        where: { email: 'anton@example.com' },
      });
      expect(prismaMock.user.create).not.toHaveBeenCalled();
    });

    it('throws ConflictException when the email becomes duplicated during user creation', async () => {
      const registrationData = {
        email: 'anton@example.com',
        name: 'Anton',
        password: 'safePassword123',
        confirmPassword: 'safePassword123',
      };
      const uniqueConstraintError = new Prisma.PrismaClientKnownRequestError('Unique constraint failed on the email', {
        code: 'P2002',
        clientVersion: '7.10.1',
        meta: { modelName: 'User', target: ['email'] },
      });

      prismaMock.user.findUnique.mockResolvedValueOnce(null);
      prismaMock.user.create.mockRejectedValueOnce(uniqueConstraintError);

      await expect(service.register(registrationData)).rejects.toThrow(ConflictException);
      expect(prismaMock.user.create).toHaveBeenCalledOnce();
    });

    it('hashes the password and creates a user when the email is available', async () => {
      const validRegistrationData = {
        email: 'anton@example.com',
        name: 'Anton',
        bggUsername: 'anton_the_great',
        password: 'safePassword123',
        confirmPassword: 'safePassword123',
      };
      const createdUser = {
        id: 'user-123',
        email: validRegistrationData.email,
        name: validRegistrationData.name,
        bggUsername: validRegistrationData.bggUsername,
        createdAt: new Date(),
      };

      prismaMock.user.findUnique.mockResolvedValueOnce(null);
      prismaMock.user.create.mockResolvedValueOnce(createdUser);

      await expect(service.register(validRegistrationData)).resolves.toEqual(createdUser);

      expect(prismaMock.user.create).toHaveBeenCalledExactlyOnceWith({
        data: {
          email: validRegistrationData.email,
          name: validRegistrationData.name,
          bggUsername: validRegistrationData.bggUsername,
          passwordHash: expect.stringMatching(/^\$argon2id\$/),
        },
        select: { id: true, email: true, name: true, bggUsername: true, createdAt: true },
      });
    });
  });

  describe('login', () => {
    const loginData = {
      email: 'anton@example.com',
      password: 'safePassword123',
    };

    it('throws UnauthorizedException when the user does not exist', async () => {
      prismaMock.user.findUnique.mockResolvedValueOnce(null);

      await expect(service.login(loginData)).rejects.toThrow(UnauthorizedException);

      expect(prismaMock.user.findUnique).toHaveBeenCalledWith({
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
      expect(jwtServiceMock.signAsync).not.toHaveBeenCalled();
    });

    it('throws UnauthorizedException when the password is incorrect', async () => {
      const user = {
        id: 'user-123',
        email: loginData.email,
        name: 'Anton',
        bggUsername: null,
        passwordHash: await argon2.hash('a-different-password'),
        createdAt: new Date(),
      };

      prismaMock.user.findUnique.mockResolvedValueOnce(user);

      await expect(service.login(loginData)).rejects.toThrow(UnauthorizedException);

      expect(jwtServiceMock.signAsync).not.toHaveBeenCalled();
    });

    it('returns an access token and safe user data when credentials are valid', async () => {
      const createdAt = new Date();
      const user = {
        id: 'user-123',
        email: loginData.email,
        name: 'Anton',
        bggUsername: 'anton_the_great',
        passwordHash: await argon2.hash(loginData.password),
        createdAt,
      };
      const accessToken = 'signed-access-token';

      prismaMock.user.findUnique.mockResolvedValueOnce(user);
      jwtServiceMock.signAsync.mockResolvedValueOnce(accessToken);

      await expect(service.login(loginData)).resolves.toEqual({
        accessToken,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          bggUsername: user.bggUsername,
          createdAt: user.createdAt,
        },
      });

      expect(jwtServiceMock.signAsync).toHaveBeenCalledExactlyOnceWith({ sub: user.id });
    });
  });

  describe('getUserProfileById', () => {
    const userId = 'user-123';
    const findUserProfileArgs = {
      where: { id: userId },
      select: {
        id: true,
        name: true,
        bggUsername: true,
        email: true,
        createdAt: true,
      },
    };

    it('returns the user profile when the user exists', async () => {
      const userProfile = {
        id: userId,
        name: 'Anton',
        bggUsername: 'anton_the_great',
        email: 'anton@example.com',
        createdAt: new Date(),
      };

      prismaMock.user.findUnique.mockResolvedValueOnce(userProfile);

      await expect(service.getUserProfileById(userId)).resolves.toEqual(userProfile);

      expect(prismaMock.user.findUnique).toHaveBeenCalledExactlyOnceWith(findUserProfileArgs);
    });

    it('throws UnauthorizedException when the user does not exist', async () => {
      prismaMock.user.findUnique.mockResolvedValueOnce(null);

      await expect(service.getUserProfileById(userId)).rejects.toThrow(UnauthorizedException);

      expect(prismaMock.user.findUnique).toHaveBeenCalledExactlyOnceWith(findUserProfileArgs);
    });
  });
});
