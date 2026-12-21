import { ApiProperty } from '@nestjs/swagger';

export class ApiErrorResponseDto {
  @ApiProperty({
    description: 'HTTP status code of the error response.',
    example: 400,
  })
  statusCode: number;

  @ApiProperty({
    description: 'Error message. Validation errors return an array of messages; other HTTP errors return a string.',
    oneOf: [
      { type: 'string', example: 'Invalid request' },
      { type: 'array', items: { type: 'string' }, example: ['email must be an email'] },
    ],
  })
  message: string | string[];

  @ApiProperty({
    description: 'Short HTTP error label.',
    example: 'Bad Request',
  })
  error: string;
}
