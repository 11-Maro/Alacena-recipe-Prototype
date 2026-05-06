import { IsOptional, IsNumber, IsString, IsArray, IsEnum, Min, Max } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export enum DietType {
  OMNIVORO = 'omnivoro',
  VEGETARIANO = 'vegetariano',
  VEGANO = 'vegano',
}

export enum ProteinPreference {
  POLLO = 'pollo',
  RES = 'res',
  CERDO = 'cerdo',
  NINGUNA = 'ninguna',
}

export class SearchRecipesDto {
  @ApiPropertyOptional({ example: 30, description: 'Mínimo de proteínas (g)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minProtein?: number;

  @ApiPropertyOptional({ example: 100, description: 'Máximo de proteínas (g)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  maxProtein?: number;

  @ApiPropertyOptional({ example: 500, description: 'Máximo de calorías' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  maxCalories?: number;

  @ApiPropertyOptional({ example: 50, description: 'Máximo de carbohidratos (g)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  maxCarbs?: number;

  @ApiPropertyOptional({ example: 30, description: 'Máximo de grasas (g)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  maxFat?: number;

  @ApiPropertyOptional({ enum: DietType, example: 'vegetariano' })
  @IsOptional()
  @IsEnum(DietType)
  dietType?: DietType;

  @ApiPropertyOptional({ enum: ProteinPreference, example: 'pollo' })
  @IsOptional()
  @IsEnum(ProteinPreference)
  proteinPreference?: ProteinPreference;

  @ApiPropertyOptional({ example: ['no-gluten', 'no-lacteos'], description: 'Restricciones alimentarias' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  restrictions?: string[];

  @ApiPropertyOptional({ example: 30, description: 'Tiempo máximo en minutos' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  timeAvailable?: number;

  @ApiPropertyOptional({ example: ['peanuts', 'shellfish'], description: 'Intolerancias/alergias' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  intolerances?: string[];

  @ApiPropertyOptional({ example: 10, description: 'Número de resultados' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  number?: number;
}
