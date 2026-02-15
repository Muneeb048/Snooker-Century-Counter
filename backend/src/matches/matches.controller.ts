import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { MatchesService } from './matches.service';
import { Match } from './match.schema';

@Controller('matches')
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Post()
  async create(@Body() matchData: Partial<Match>): Promise<Match> {
    return this.matchesService.create(matchData);
  }

  @Get()
  async findAll(): Promise<Match[]> {
    return this.matchesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Match | null> {
    return this.matchesService.findOne(id);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<Match | null> {
    return this.matchesService.delete(id);
  }
}
