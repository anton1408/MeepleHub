import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { GamesService } from './games.service.js';
import { SearchGamesQueryDto } from './dto/search-games-query.dto.js';
import {
  ApiBadGatewayResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { ApiErrorResponseDto } from '../common/dto/api-error-response.dto.js';
import { BggSearchResultResponseDto } from './dto/bgg-search-result-response.dto.js';
import { GameResponseDto } from './dto/game-response.dto.js';

@ApiTags('games')
@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get()
  @ApiOperation({
    summary: 'List games stored in MeepleHub',
    description: 'Returns all games currently stored in the local database, ordered by name.',
  })
  @ApiOkResponse({ type: GameResponseDto, isArray: true, description: 'Games stored in the MeepleHub database.' })
  getAllGames() {
    return this.gamesService.findAll();
  }

  @Get('search')
  @ApiOperation({
    summary: 'Search BoardGameGeek for games',
    description:
      'Searches BoardGameGeek using the required query parameter and returns matching BGG results. Search results are not added to the local database by this endpoint.',
  })
  @ApiQuery({
    name: 'query',
    description: 'Game name or search terms. Leading and trailing whitespace is removed; the value must not be empty.',
    required: true,
    type: String,
    example: 'Catan',
  })
  @ApiOkResponse({
    type: BggSearchResultResponseDto,
    isArray: true,
    description: 'Matching BoardGameGeek search results.',
  })
  @ApiBadRequestResponse({ type: ApiErrorResponseDto, description: 'The query parameter is missing or empty.' })
  @ApiBadGatewayResponse({ type: ApiErrorResponseDto, description: 'BoardGameGeek is unavailable.' })
  getSearch(@Query() queryDto: SearchGamesQueryDto) {
    return this.gamesService.search(queryDto.query);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get a game by its BoardGameGeek ID',
    description:
      'Returns game details for the specified BGG ID. MeepleHub serves fresh cached data when available, fetches missing or stale data from BoardGameGeek, and can return stale cached data if BGG is unavailable.',
  })
  @ApiParam({
    name: 'id',
    description: 'Numeric BoardGameGeek ID of the game.',
    type: Number,
    example: 13,
  })
  @ApiOkResponse({ type: GameResponseDto, description: 'Game details from the local cache or BoardGameGeek.' })
  @ApiBadRequestResponse({ type: ApiErrorResponseDto, description: 'The path parameter is not a valid integer.' })
  @ApiNotFoundResponse({ type: ApiErrorResponseDto, description: 'No game exists in BoardGameGeek with this ID.' })
  @ApiBadGatewayResponse({
    type: ApiErrorResponseDto,
    description: 'BoardGameGeek is unavailable and no cached game is available.',
  })
  getGame(@Param('id', ParseIntPipe) bggId: number) {
    return this.gamesService.findOne(bggId);
  }
}
