export class Recipe {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
  
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };

  diets: string[];
  dishTypes: string[];
  
  ingredients?: {
    name: string;
    amount: number;
    unit: string;
  }[];
  
  instructions?: string[];
  sourceUrl?: string;
}
