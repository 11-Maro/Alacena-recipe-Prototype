import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { RecipesController } from './recipes.controller';
import { RecipesService } from './recipes.service';
import { SpoonacularService } from './spoonacular.service';

@Module({
  imports: [HttpModule],
  controllers: [RecipesController],
  providers: [RecipesService, SpoonacularService],
})
export class RecipesModule {}
