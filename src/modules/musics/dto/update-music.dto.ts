import { ApiPropertyOptional } from '@nestjs/swagger';
import { PartialType } from '@nestjs/mapped-types';
import { CreateMusicDto } from './create-music.dto';

export class UpdateMusicDto extends PartialType(CreateMusicDto) {
  @ApiPropertyOptional({ description: 'Name of the music', example: 'New Name' })
  name?: string;

  @ApiPropertyOptional({ description: 'Author of the music', example: 'New Author' })
  author?: string;

  @ApiPropertyOptional({ description: 'Duration of the music', example: '04:30' })
  duration?: string;

  @ApiPropertyOptional({ description: 'Genre of the music', example: 'Pop' })
  genre?: string;
}