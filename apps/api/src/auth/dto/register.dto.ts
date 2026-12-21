import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { Match } from '../validators/match.decorator.js';

export class RegisterDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  @IsEmail()
  @ApiProperty({
    description:
      'User email address. Leading and trailing whitespace is removed, and the address is converted to lowercase.',
    format: 'email',
    example: 'anton@example.com',
  })
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8, {
    message: 'password is too short',
  })
  @MaxLength(20, {
    message: 'password is too long',
  })
  @ApiProperty({
    description: 'User password. Must be between 8 and 20 characters long.',
    format: 'password',
    writeOnly: true,
    minLength: 8,
    maxLength: 20,
    example: 'StrongPass123',
  })
  password: string;

  @IsString()
  @IsNotEmpty()
  @Match('password', { message: 'passwords do not match' })
  @ApiProperty({
    description: 'Password confirmation. Must match the password field.',
    format: 'password',
    writeOnly: true,
    example: 'StrongPass123',
  })
  confirmPassword: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MinLength(3, {
    message: 'name is too short',
  })
  @MaxLength(20, {
    message: 'name is too long',
  })
  @ApiProperty({
    description:
      'User display name. Must be between 3 and 20 characters long. Leading and trailing whitespace is removed.',
    minLength: 3,
    maxLength: 20,
    example: 'Anton',
  })
  name: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @ApiPropertyOptional({
    description:
      'BoardGameGeek username. If provided, it must not be empty. Leading and trailing whitespace is removed.',
    example: 'anton_bgg',
  })
  bggUsername?: string;
}
