import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Music } from 'src/entities/music.entity';
import { MusicsController } from './music.controller';
import { MusicsService } from './musics.service';

@Module({
  imports: [TypeOrmModule.forFeature([Music])],
  providers: [MusicsService],
  controllers: [MusicsController],
  exports: [MusicsService],
})
export class MusicsModule {}
