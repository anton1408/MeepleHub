import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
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
  @ApiProperty({
    description: 'User password. It is checked as provided and is not trimmed.',
    format: 'password',
    writeOnly: true,
    example: 'StrongPass123',
  })
  password: string;
}
