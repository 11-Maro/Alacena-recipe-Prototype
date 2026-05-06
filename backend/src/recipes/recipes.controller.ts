import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RecipesService } from './recipes.service';
import { SearchRecipesDto } from './dto/search-recipes.dto';
import { Recipe } from './entities/recipe.entity';

@ApiTags('recipes')
@Controller('recipes')
export class RecipesController {
  constructor(private readonly recipesService: RecipesService) {}

  @Post('search')
  @ApiOperation({ summary: 'Buscar recetas por filtros nutricionales' })
  @ApiResponse({ status: 200, description: 'Lista de recetas encontradas', type: [Recipe] })
  @ApiResponse({ status: 400, description: 'Parámetros inválidos' })
  async search(@Body() dto: SearchRecipesDto): Promise<Recipe[]> {
    return this.recipesService.search(dto);
  }
}
