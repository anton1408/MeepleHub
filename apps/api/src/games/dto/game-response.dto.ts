import { ApiProperty } from '@nestjs/swagger';

export class GameResponseDto {
  @ApiProperty({ description: 'MeepleHub internal game record ID.', example: 'cm123abc00001gameid' })
  id: string;

  @ApiProperty({ description: 'BoardGameGeek ID of the game.', example: 13 })
  bggId: number;

  @ApiProperty({ description: 'Game title.', example: 'Catan' })
  name: string;

  @ApiProperty({
    description: 'Game description, if provided by BoardGameGeek.',
    type: String,
    nullable: true,
    example: null,
  })
  description: string | null;

  @ApiProperty({
    description: 'Year the game was published, if available.',
    type: Number,
    nullable: true,
    example: 1995,
  })
  yearPublished: number | null;

  @ApiProperty({ description: 'URL of the game image, if available.', type: String, nullable: true, example: null })
  image: string | null;

  @ApiProperty({
    description: 'URL of the game thumbnail, if available.',
    type: String,
    nullable: true,
    example: null,
  })
  thumbnail: string | null;

  @ApiProperty({ description: 'Minimum number of players, if available.', type: Number, nullable: true, example: 3 })
  minPlayers: number | null;

  @ApiProperty({ description: 'Maximum number of players, if available.', type: Number, nullable: true, example: 4 })
  maxPlayers: number | null;

  @ApiProperty({ description: 'Playing time in minutes, if available.', type: Number, nullable: true, example: 90 })
  playingTime: number | null;

  @ApiProperty({
    description: 'BoardGameGeek average rating, if available.',
    type: Number,
    nullable: true,
    example: 7.2,
  })
  averageRating: number | null;

  @ApiProperty({
    description: 'Date and time when this game was last synchronized with BoardGameGeek.',
    type: String,
    format: 'date-time',
    nullable: true,
    example: '2026-12-18T12:00:00.000Z',
  })
  bggSyncedAt: Date | null;

  @ApiProperty({
    description: 'Date and time when this record was created in MeepleHub.',
    type: String,
    format: 'date-time',
    example: '2026-12-18T12:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Date and time when this record was last updated in MeepleHub.',
    type: String,
    format: 'date-time',
    example: '2026-12-18T12:00:00.000Z',
  })
  updatedAt: Date;
}
