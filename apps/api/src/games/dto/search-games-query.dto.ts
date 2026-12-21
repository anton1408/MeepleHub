import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

export class SearchGamesQueryDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Game name or search terms. Leading and trailing whitespace is removed; the value must not be empty.',
    example: 'Catan',
  })
  query: string;
}
