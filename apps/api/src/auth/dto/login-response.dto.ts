import { ApiProperty } from '@nestjs/swagger';
import { UserProfileResponseDto } from './user-profile-response.dto.js';

export class LoginResponseDto {
  @ApiProperty({
    description: 'Signed JWT access token. Expires one hour after it is issued.',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9…',
  })
  accessToken: string;

  @ApiProperty({ description: 'Public profile of the authenticated user.', type: () => UserProfileResponseDto })
  user: UserProfileResponseDto;
}
