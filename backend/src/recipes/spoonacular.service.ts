import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

interface FindByNutrientsParams {
  minProtein?: number;
  maxProtein?: number;
  maxCalories?: number;
  maxCarbs?: number;
  maxFat?: number;
  diet?: string;
  intolerances?: string;
  maxReadyTime?: number;
  number?: number;
}

@Injectable()
export class SpoonacularService {
  private readonly baseUrl = 'https://api.spoonacular.com';
  private readonly apiKey: string;

  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {
    this.apiKey = this.config.get<string>('SPOONACULAR_API_KEY') || '';
  }

  async findByNutrients(params: FindByNutrientsParams): Promise<any[]> {
    if (!this.apiKey) {
      throw new HttpException('API key not configured', HttpStatus.INTERNAL_SERVER_ERROR);
    }

    const queryParams = new URLSearchParams({
      apiKey: this.apiKey,
      addRecipeInformation: 'true',
      fillIngredients: 'true',
    });

    if (params.minProtein) queryParams.append('minProtein', params.minProtein.toString());
    if (params.maxProtein) queryParams.append('maxProtein', params.maxProtein.toString());
    if (params.maxCalories) queryParams.append('maxCalories', params.maxCalories.toString());
    if (params.maxCarbs) queryParams.append('maxCarbs', params.maxCarbs.toString());
    if (params.maxFat) queryParams.append('maxFat', params.maxFat.toString());
    if (params.diet) queryParams.append('diet', params.diet);
    if (params.intolerances) queryParams.append('intolerances', params.intolerances);
    if (params.maxReadyTime) queryParams.append('maxReadyTime', params.maxReadyTime.toString());
    if (params.number) queryParams.append('number', params.number.toString());

    const url = `${this.baseUrl}/recipes/complexSearch?${queryParams.toString()}`;

    try {
      const response = await firstValueFrom(this.http.get(url));
      return response.data.results || [];
    } catch (error: any) {
      const status = error.response?.status || HttpStatus.INTERNAL_SERVER_ERROR;
      const message = error.response?.data?.message || 'Failed to fetch recipes';
      throw new HttpException(message, status);
    }
  }
}
