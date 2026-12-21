import { Body, Controller, Post, Get, HttpCode, HttpStatus, UseGuards, Req } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { AuthService } from './auth.service.js';
import { AuthGuard } from '@nestjs/passport';

import type { Request } from 'express';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ApiErrorResponseDto } from '../common/dto/api-error-response.dto.js';
import { LoginResponseDto } from './dto/login-response.dto.js';
import { UserProfileResponseDto } from './dto/user-profile-response.dto.js';

type AuthenticatedRequest = Request & {
  user: {
    userId: string;
  };
};

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({
    summary: 'Register a user account',
    description:
      'Creates a new user account and returns the public user profile. Registration does not log the user in or issue an access token.',
  })
  @ApiBody({ type: RegisterDto, description: 'Registration details for the new user account.' })
  @ApiCreatedResponse({ type: UserProfileResponseDto, description: 'The new user account was created.' })
  @ApiBadRequestResponse({ type: ApiErrorResponseDto, description: 'The registration data is invalid.' })
  @ApiConflictResponse({ type: ApiErrorResponseDto, description: 'A user with this email address already exists.' })
  register(@Body() registrationData: RegisterDto) {
    return this.authService.register(registrationData);
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  @ApiOperation({
    summary: 'Log in and receive an access token',
    description:
      'Validates the user credentials and returns a one-hour JWT access token together with the public user profile.',
  })
  @ApiBody({ type: LoginDto, description: 'Email and password used to authenticate the user.' })
  @ApiOkResponse({ type: LoginResponseDto, description: 'The user is authenticated and an access token is returned.' })
  @ApiBadRequestResponse({ type: ApiErrorResponseDto, description: 'The login data is invalid.' })
  @ApiUnauthorizedResponse({ type: ApiErrorResponseDto, description: 'The email address or password is incorrect.' })
  login(@Body() loginData: LoginDto) {
    return this.authService.login(loginData);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Get the authenticated user profile',
    description: 'Returns the public profile of the user identified by the subject in the valid Bearer access token.',
  })
  @ApiOkResponse({ type: UserProfileResponseDto, description: 'The authenticated user profile.' })
  @ApiUnauthorizedResponse({
    type: ApiErrorResponseDto,
    description: 'The access token is missing, invalid, or expired.',
  })
  getCurrentUser(@Req() request: AuthenticatedRequest) {
    return this.authService.getUserProfileById(request.user.userId);
  }
}
