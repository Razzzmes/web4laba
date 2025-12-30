import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { Music } from 'src/entities/music.entity';
import { CreateMusicDto } from './dto/create-music.dto';
import { QueryMusicDto } from './dto/query-music.dto';
import { UpdateMusicDto } from './dto/update-music.dto';
import { MusicsService } from './musics.service';

@ApiTags('musics')
@Controller('musics')
export class MusicsController {
  constructor(private readonly musicsService: MusicsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new music' })
  @ApiCreatedResponse({
    description: 'The music has been successfully created.',
    type: Music,
  })
  @ApiBadRequestResponse({ description: 'Invalid input data.' })
  @ApiBody({ type: CreateMusicDto })
  create(@Body() createMusicDto: CreateMusicDto) {
    return this.musicsService.create(createMusicDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all musics with pagination and filtering' })
  @ApiOkResponse({
    description: 'List of musics retrieved successfully.',
    type: [Music],
  })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'author', required: false, type: String })
  @ApiQuery({ name: 'genre', required: false, type: String })
  @ApiQuery({
    name: 'sortBy',
    required: false,
    enum: ['id', 'name', 'author', 'duration', 'genre', 'createdAt'],
  })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['ASC', 'DESC'] })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'includeStats', required: false, type: Boolean })
  findAll(@Query() query: QueryMusicDto) {
    return this.musicsService.findAll(query);
  }

  @Get('stats/duration')
  @ApiOperation({ summary: 'Get duration statistics for musics' })
  @ApiOkResponse({
    description: 'Duration statistics retrieved successfully.',
    schema: {
      example: {
        totalDuration: 'PT1H30M',
        averageDuration: 'PT3M45S',
        count: 25,
      },
    },
  })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'author', required: false, type: String })
  @ApiQuery({ name: 'genre', required: false, type: String })
  async getDurationStats(@Query() query: QueryMusicDto) {
    const where: any = {};

    if (query.search) where.name = query.search;
    if (query.author) where.author = query.author;
    if (query.genre) where.genre = query.genre;

    return await this.musicsService.getDurationStats(where);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a music by ID' })
  @ApiOkResponse({
    description: 'Music retrieved successfully.',
    type: Music,
  })
  @ApiNotFoundResponse({ description: 'Music not found.' })
  @ApiBadRequestResponse({ description: 'Invalid UUID format.' })
  @ApiParam({
    name: 'id',
    type: String,
    format: 'uuid',
    description: 'Music ID',
  })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.musicsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a music' })
  @ApiOkResponse({
    description: 'Music updated successfully.',
    type: Music,
  })
  @ApiNotFoundResponse({ description: 'Music not found.' })
  @ApiBadRequestResponse({ description: 'Invalid input data.' })
  @ApiParam({
    name: 'id',
    type: String,
    format: 'uuid',
    description: 'Music ID',
  })
  @ApiBody({ type: UpdateMusicDto })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateMusicDto: UpdateMusicDto,
  ) {
    return this.musicsService.update(id, updateMusicDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a music' })
  @ApiNoContentResponse({ description: 'Music deleted successfully.' })
  @ApiNotFoundResponse({ description: 'Music not found.' })
  @ApiBadRequestResponse({ description: 'Invalid UUID format.' })
  @ApiParam({
    name: 'id',
    type: String,
    format: 'uuid',
    description: 'Music ID',
  })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.musicsService.remove(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Completely replace a music (PUT)' })
  @ApiOkResponse({
    description: 'Music completely replaced successfully.',
    type: Music,
  })
  @ApiNotFoundResponse({ description: 'Music not found.' })
  @ApiBadRequestResponse({ description: 'Invalid input data.' })
  @ApiParam({
    name: 'id',
    type: String,
    format: 'uuid',
    description: 'Music ID',
  })
  @ApiBody({ type: CreateMusicDto })
  replace(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() createMusicDto: CreateMusicDto,
  ) {
    return this.musicsService.replace(id, createMusicDto);
  }
}
