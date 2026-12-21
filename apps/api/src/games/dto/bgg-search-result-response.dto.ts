import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class BggSearchResultResponseDto {
  @ApiProperty({ description: 'BoardGameGeek ID of the search result.', example: '13' })
  id: string;

  @ApiProperty({ description: 'Game title returned by BoardGameGeek.', example: 'Catan' })
  name: string;

  @ApiPropertyOptional({ description: 'Publication year, when provided by BoardGameGeek.', example: 1995 })
  yearPublished?: number;
}
