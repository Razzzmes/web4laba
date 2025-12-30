import { ApiProperty } from '@nestjs/swagger';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Music {
  @ApiProperty({
    description: 'Unique identifier of the music',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'Name of the music',
    example: 'Bohemian Rhapsody',
  })
  @Column()
  name: string;

  @ApiProperty({
    description: 'Author/artist of the music',
    example: 'Queen',
  })
  @Column()
  author: string;

  @ApiProperty({
    description: 'Duration of the music',
    example: '05:55',
  })
  @Column({ type: 'interval' })
  duration: string;

  @ApiProperty({
    description: 'Genre of the music',
    example: 'Rock',
  })
  @Column()
  genre: string;

  @ApiProperty({
    description: 'Creation timestamp',
    example: '2024-01-01T00:00:00.000Z',
  })
  @CreateDateColumn()
  createdAt: Date;
}
