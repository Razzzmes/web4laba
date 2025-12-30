import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Music } from 'src/entities/music.entity';
import { FindOptionsWhere, Like, Repository } from 'typeorm';
import { CreateMusicDto } from './dto/create-music.dto';
import { QueryMusicDto } from './dto/query-music.dto';
import { UpdateMusicDto } from './dto/update-music.dto';

@Injectable()
export class MusicsService {
  constructor(
    @InjectRepository(Music)
    private readonly musicRepository: Repository<Music>,
  ) {}

  async create(createMusicDto: CreateMusicDto): Promise<Music> {
    const music = this.musicRepository.create(createMusicDto);
    return await this.musicRepository.save(music);
  }

  async findAll(query: QueryMusicDto): Promise<{
    data: Music[];
    total: number;
    page: number;
    limit: number;
    stats?: {
      avgDuration?: string;
      maxDuration?: string;
      minDuration?: string;
    };
  }> {
    const { page = 1, limit = 10, sortBy, sortOrder, ...filters } = query;
    const skip = (page - 1) * limit;

    const where: FindOptionsWhere<Music> = {};

    if (filters.search) {
      where.name = Like(`%${filters.search}%`);
    }

    if (filters.author) {
      where.author = Like(`%${filters.author}%`);
    }

    if (filters.genre) {
      where.genre = Like(`%${filters.genre}%`);
    }

    const [data, total] = await this.musicRepository.findAndCount({
      where,
      order: { [sortBy || 'createdAt']: sortOrder || 'DESC' },
      skip,
      take: limit,
    });

    let stats;
    if (query.includeStats) {
      stats = await this.getDurationStats(where);
    }

    return {
      data,
      total,
      page,
      limit,
      stats,
    };
  }

  async getDurationStats(where?: FindOptionsWhere<Music>): Promise<{
    avgDuration: string;
    maxDuration: string;
    minDuration: string;
  }> {
    const queryBuilder = this.musicRepository.createQueryBuilder('music');

    if (where) {
      Object.keys(where).forEach((key) => {
        if (where[key]) {
          queryBuilder.andWhere(`music.${key} LIKE :${key}`, {
            [key]: `%${where[key]}%`,
          });
        }
      });
    }

    const result = await queryBuilder
      .select([
        'AVG(EXTRACT(EPOCH FROM music.duration)) as avg_seconds',
        'MAX(EXTRACT(EPOCH FROM music.duration)) as max_seconds',
        'MIN(EXTRACT(EPOCH FROM music.duration)) as min_seconds',
      ])
      .getRawOne();

    const formatSeconds = (seconds: number): string => {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const secs = Math.floor(seconds % 60);
      return `${hours.toString().padStart(2, '0')}:${minutes
        .toString()
        .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return {
      avgDuration: formatSeconds(parseFloat(result?.avg_seconds) || 0),
      maxDuration: formatSeconds(parseFloat(result?.max_seconds) || 0),
      minDuration: formatSeconds(parseFloat(result?.min_seconds) || 0),
    };
  }

  async findOne(id: string): Promise<Music> {
    const music = await this.musicRepository.findOne({ where: { id } });

    if (!music) {
      throw new NotFoundException(`Music with ID ${id} not found`);
    }

    return music;
  }

  async update(id: string, updateMusicDto: UpdateMusicDto): Promise<Music> {
    const music = await this.findOne(id);

    Object.assign(music, updateMusicDto);

    return await this.musicRepository.save(music);
  }

  async remove(id: string): Promise<void> {
    const result = await this.musicRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Music with ID ${id} not found`);
    }
  }

  async replace(id: string, createMusicDto: CreateMusicDto): Promise<Music> {
    const existingMusic = await this.musicRepository.findOne({
      where: { id },
      select: ['id'],
    });

    if (!existingMusic) {
      throw new NotFoundException(`Music with ID ${id} not found`);
    }

    const music = this.musicRepository.create({
      id,
      ...createMusicDto,
    });

    return await this.musicRepository.save(music);
  }
}
