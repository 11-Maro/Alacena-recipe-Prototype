import { Injectable } from '@nestjs/common';
import { SpoonacularService } from './spoonacular.service';
import { SearchRecipesDto, DietType, ProteinPreference } from './dto/search-recipes.dto';
import { Recipe } from './entities/recipe.entity';

@Injectable()
export class RecipesService {
  constructor(private readonly spoonacular: SpoonacularService) {}

  async search(dto: SearchRecipesDto): Promise<Recipe[]> {
    const spoonacularDiet = this.mapDietToSpoonacular(dto.dietType);
    const spoonacularIntolerances = this.mapRestrictionsToIntolerances(dto.restrictions);
    
    const params = {
      minProtein: dto.minProtein,
      maxProtein: dto.maxProtein,
      maxCalories: dto.maxCalories,
      maxCarbs: dto.maxCarbs,
      maxFat: dto.maxFat,
      diet: spoonacularDiet,
      intolerances: spoonacularIntolerances,
      maxReadyTime: dto.timeAvailable,
      number: dto.number || 10,
    };

    const recipes = await this.spoonacular.findByNutrients(params);

    return recipes
      .filter(r => this.matchesProteinPreference(r, dto.proteinPreference))
      .map(r => this.transformRecipe(r));
  }

  private mapDietToSpoonacular(diet?: DietType): string | undefined {
    const mapping: Partial<Record<DietType, string>> = {
      [DietType.VEGETARIANO]: 'vegetarian',
      [DietType.VEGANO]: 'vegan',
    };
    return diet ? mapping[diet] : undefined;
  }

  private mapRestrictionsToIntolerances(restrictions?: string[]): string | undefined {
    if (!restrictions?.length) return undefined;
    
    const mapping: Record<string, string> = {
      'no-gluten': 'gluten',
      'no-lacteos': 'dairy',
    };
    
    return restrictions
      .map(r => mapping[r])
      .filter(Boolean)
      .join(',');
  }

  private matchesProteinPreference(recipe: any, preference?: ProteinPreference): boolean {
    if (!preference || preference === ProteinPreference.NINGUNA) return true;
    
    const dishTypes = (recipe.dishTypes || []).map((d: string) => d.toLowerCase());
    const title = recipe.title?.toLowerCase() || '';
    
    const mapping: Record<ProteinPreference, string[]> = {
      [ProteinPreference.POLLO]: ['chicken'],
      [ProteinPreference.RES]: ['beef', 'steak'],
      [ProteinPreference.CERDO]: ['pork'],
      [ProteinPreference.NINGUNA]: [],
    };
    
    const keywords = mapping[preference];
    return keywords.some(k => dishTypes.includes(k) || title.includes(k));
  }

  private transformRecipe(apiRecipe: any): Recipe {
    const nutrients = apiRecipe.nutrition?.nutrients || [];
    const findNutrient = (name: string) => 
      nutrients.find((n: any) => n.name.toLowerCase() === name.toLowerCase())?.amount || 0;

    return {
      id: apiRecipe.id,
      title: apiRecipe.title,
      image: apiRecipe.image,
      readyInMinutes: apiRecipe.readyInMinutes || 30,
      servings: apiRecipe.servings || 1,
      nutrition: {
        calories: findNutrient('calories'),
        protein: findNutrient('protein'),
        carbs: findNutrient('carbohydrates'),
        fat: findNutrient('fat'),
      },
      diets: apiRecipe.diets || [],
      dishTypes: apiRecipe.dishTypes || [],
    };
  }
}
