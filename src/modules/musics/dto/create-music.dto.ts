import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateMusicDto {
  @ApiProperty({
    description: 'Name of the music',
    example: 'Bohemian Rhapsody',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Author/artist of the music',
    example: 'Queen',
  })
  @IsString()
  @IsNotEmpty()
  author: string;

  @ApiProperty({
    description: 'Duration of the music in format MM:SS or HH:MM:SS',
    example: '05:55',
  })
  @IsString()
  @Matches(/^(\d{1,2}:)?[0-5]?\d:[0-5]\d$/, {
    message:
      'Duration must be in format MM:SS or HH:MM:SS (e.g., 03:45 or 1:23:45)',
  })
  duration: string;

  @ApiProperty({
    description: 'Genre of the music',
    example: 'Rock',
  })
  @IsString()
  @IsNotEmpty()
  genre: string;
}