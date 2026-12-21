import { ApiProperty } from '@nestjs/swagger';

export class UserProfileResponseDto {
  @ApiProperty({ description: 'MeepleHub user ID.', example: 'cm123abc00001userid' })
  id: string;

  @ApiProperty({ description: 'User email address.', format: 'email', example: 'anton@example.com' })
  email: string;

  @ApiProperty({ description: 'User display name.', example: 'Anton' })
  name: string;

  @ApiProperty({
    description: 'BoardGameGeek username, if linked.',
    type: String,
    nullable: true,
    example: null,
  })
  bggUsername: string | null;

  @ApiProperty({
    description: 'Date and time when the user account was created.',
    type: String,
    format: 'date-time',
    example: '2026-12-18T12:00:00.000Z',
  })
  createdAt: Date;
}
