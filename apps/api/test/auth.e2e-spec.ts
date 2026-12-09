import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AuthController } from '../src/auth/auth.controller.js';
import { AuthService } from '../src/auth/auth.service.js';
import { JwtStrategy } from '../src/auth/jwt.strategy.js';

describe('AuthController (e2e)', () => {
  let app: INestApplication<App>;
  let jwtService: JwtService;

  const jwtSecret = 'e2e-test-secret';
  const authServiceMock = {
    getUserProfileById: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [PassportModule, JwtModule.register({ secret: jwtSecret })],
      controllers: [AuthController],
      providers: [
        JwtStrategy,
        {
          provide: AuthService,
          useValue: authServiceMock,
        },
        {
          provide: ConfigService,
          useValue: {
            getOrThrow: vi.fn().mockReturnValue(jwtSecret),
          },
        },
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    jwtService = moduleFixture.get<JwtService>(JwtService);
  });

  it('GET /auth/me returns 401 when the request has no access token', async () => {
    await request(app.getHttpServer()).get('/auth/me').expect(401);

    expect(authServiceMock.getUserProfileById).not.toHaveBeenCalled();
  });

  it('GET /auth/me returns the authenticated user profile', async () => {
    const userProfile = {
      id: 'user-123',
      email: 'anton@example.com',
      name: 'Anton',
      bggUsername: 'anton_the_great',
      createdAt: new Date('2026-12-09T10:00:00.000Z').toISOString(),
    };
    const accessToken = await jwtService.signAsync({ sub: userProfile.id });

    authServiceMock.getUserProfileById.mockResolvedValueOnce(userProfile);

    await request(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200)
      .expect(userProfile);

    expect(authServiceMock.getUserProfileById).toHaveBeenCalledExactlyOnceWith(userProfile.id);
  });

  it('GET /auth/me returns 401 when the access token is invalid', async () => {
    await request(app.getHttpServer()).get('/auth/me').set('Authorization', 'Bearer invalid-token').expect(401);

    expect(authServiceMock.getUserProfileById).not.toHaveBeenCalled();
  });

  afterEach(async () => {
    await app.close();
  });
});
