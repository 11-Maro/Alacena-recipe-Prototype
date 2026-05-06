export type DietCategory = 'omnivoro' | 'vegetariano' | 'vegano';
export type ProteinCategory = 'pollo' | 'res' | 'cerdo' | 'pescado' | 'ninguna';
export type GoalCategory = 'alto-proteina' | 'bajo-calorias' | 'balanceado' | 'ganancia-muscular';

export interface Recipe {
  id: string;
  name: string;
  time: number;
  image: string;
  description: string;
  nutritionalIndicator: string;
  indicatorColor: string;
  dietTypes: DietCategory[];
  proteinTypes: ProteinCategory[];
  goals: GoalCategory[];
  tags: string[];
  ingredients: { name: string; amount: string }[];
  steps: string[];
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
  popular?: boolean;
}

function hasIngredient(recipe: Recipe, terms: string[]): boolean {
  return recipe.ingredients.some((ing) => {
    const name = ing.name.toLowerCase();
    return terms.some((term) => name.includes(term));
  });
}

function violatesRestriction(recipe: Recipe, restriction: string): boolean {
  if (restriction === 'no-pescado') {
    return recipe.proteinTypes.includes('pescado');
  }

  if (restriction === 'no-gluten') {
    const glutenTerms = ['harina', 'pasta', 'pan', 'tortilla de harina', 'avena'];
    return hasIngredient(recipe, glutenTerms);
  }

  if (restriction === 'no-lacteos') {
    const dairyTerms = ['queso', 'feta', 'parmesano', 'lacteo', 'leche', 'crema'];
    return hasIngredient(recipe, dairyTerms);
  }

  return false;
}

function proteinAlignmentScore(
  recipe: Recipe,
  proteinPreference: 'pollo' | 'res' | 'cerdo' | 'ninguna',
  nutritionalGoal: 'alto-proteina' | 'bajo-calorias' | 'balanceado' | 'ganancia-muscular'
): number {
  let score = 0;

  if (proteinPreference !== 'ninguna' && recipe.proteinTypes.includes(proteinPreference)) {
    score += 2;
  }

  if (nutritionalGoal === 'alto-proteina' || nutritionalGoal === 'ganancia-muscular') {
    if (recipe.nutrition.protein >= 30) score += 2;
    if (recipe.nutrition.protein >= 40) score += 1;

    const legumeTerms = ['garbanzo', 'lenteja', 'tofu', 'edamame', 'frijol'];
    if (hasIngredient(recipe, legumeTerms)) {
      score += 1;
    }
  }

  return score;
}

export const recipes: Recipe[] = [
  {
    id: '1',
    name: 'Pollo a la plancha con verduras',
    time: 20,
    image: 'https://images.unsplash.com/photo-1771074168439-0083aaac48e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Pechuga de pollo jugosa con verduras asadas al horno. Un clásico saludable listo en minutos.',
    nutritionalIndicator: 'Alto en proteína',
    indicatorColor: 'blue',
    dietTypes: ['omnivoro'],
    proteinTypes: ['pollo'],
    goals: ['alto-proteina', 'ganancia-muscular', 'balanceado'],
    tags: ['Recomendado para tus objetivos', 'Rápido'],
    ingredients: [
      { name: 'Pechuga de pollo', amount: '200g' },
      { name: 'Calabacín', amount: '1 pieza' },
      { name: 'Pimiento rojo', amount: '1/2 pieza' },
      { name: 'Aceite de oliva', amount: '1 cdta' },
      { name: 'Ajo en polvo', amount: '1/2 cdta' },
      { name: 'Sal y pimienta', amount: 'al gusto' },
    ],
    steps: [
      'Corta las verduras en trozos medianos y salpimienta el pollo.',
      'Calienta una sartén con aceite a fuego medio-alto.',
      'Cocina el pollo 6 minutos por cada lado hasta dorar.',
      'En la misma sartén, saltea las verduras 5 minutos con ajo en polvo.',
      'Sirve el pollo sobre las verduras y disfruta.',
    ],
    nutrition: { calories: 320, protein: 42, carbs: 12, fat: 10, fiber: 4 },
    popular: true,
  },
  {
    id: '2',
    name: 'Ensalada de garbanzos y feta',
    time: 10,
    image: 'https://images.unsplash.com/photo-1771074168450-11e3f8b7aa53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Ensalada fresca y nutritiva con garbanzos, queso feta, tomates cherry y hierbas frescas.',
    nutritionalIndicator: 'Balanceado',
    indicatorColor: 'teal',
    dietTypes: ['vegetariano', 'omnivoro'],
    proteinTypes: ['ninguna'],
    goals: ['balanceado', 'bajo-calorias'],
    tags: ['Vegetariano', 'Rápido', 'Bajo en calorías'],
    ingredients: [
      { name: 'Garbanzos cocidos', amount: '200g' },
      { name: 'Queso feta', amount: '50g' },
      { name: 'Tomates cherry', amount: '100g' },
      { name: 'Pepino', amount: '1/2 pieza' },
      { name: 'Aceitunas negras', amount: '30g' },
      { name: 'Aceite de oliva + limón', amount: '2 cdas' },
    ],
    steps: [
      'Escurre y enjuaga los garbanzos.',
      'Corta el pepino, tomates y desmorona el feta.',
      'Mezcla todos los ingredientes en un bowl.',
      'Aliña con aceite, limón, sal y pimienta.',
      'Sirve fría de inmediato.',
    ],
    nutrition: { calories: 280, protein: 14, carbs: 28, fat: 12, fiber: 8 },
    popular: true,
  },
  {
    id: '3',
    name: 'Bowl de atún y arroz',
    time: 15,
    image: 'https://images.unsplash.com/photo-1592171029478-6e98b23f3f03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Bowl de arroz integral con atún, aguacate y salsa de soya. Rápido, rico y lleno de omega-3.',
    nutritionalIndicator: 'Alto en proteína',
    indicatorColor: 'blue',
    dietTypes: ['omnivoro'],
    proteinTypes: ['pescado'],
    goals: ['alto-proteina', 'balanceado'],
    tags: ['Rápido', 'Alto en proteína'],
    ingredients: [
      { name: 'Arroz integral cocido', amount: '150g' },
      { name: 'Atún en agua', amount: '120g' },
      { name: 'Aguacate', amount: '1/2 pieza' },
      { name: 'Edamame', amount: '50g' },
      { name: 'Salsa de soya', amount: '1 cda' },
      { name: 'Semillas de ajonjolí', amount: '1 cdta' },
    ],
    steps: [
      'Calienta el arroz integral previamente cocido.',
      'Escurre el atún y sazona con unas gotas de limón.',
      'Corta el aguacate en rebanadas.',
      'Coloca el arroz en la base del bowl y añade el atún, aguacate y edamame.',
      'Rocía con salsa de soya y semillas de ajonjolí.',
    ],
    nutrition: { calories: 390, protein: 38, carbs: 40, fat: 9, fiber: 6 },
    popular: true,
  },
  {
    id: '4',
    name: 'Tacos de res asada',
    time: 30,
    image: 'https://images.unsplash.com/photo-1640983743761-4f0e0204bc58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Tacos de bistec jugoso con cebolla asada, cilantro y salsa verde casera.',
    nutritionalIndicator: 'Balanceado',
    indicatorColor: 'teal',
    dietTypes: ['omnivoro'],
    proteinTypes: ['res'],
    goals: ['balanceado', 'ganancia-muscular'],
    tags: ['Recomendado para tus objetivos'],
    ingredients: [
      { name: 'Bistec de res', amount: '200g' },
      { name: 'Tortillas de maíz', amount: '3 piezas' },
      { name: 'Cebolla blanca', amount: '1/2 pieza' },
      { name: 'Cilantro fresco', amount: 'al gusto' },
      { name: 'Salsa verde', amount: '3 cdas' },
      { name: 'Limón', amount: '1 pieza' },
    ],
    steps: [
      'Salpimienta el bistec y déjalo reposar 5 minutos.',
      'Asa el bistec en comal a fuego alto 4 min por lado.',
      'Pica en cubos pequeños el bistec.',
      'Calienta las tortillas en el comal.',
      'Arma los tacos con carne, cebolla, cilantro y salsa verde.',
    ],
    nutrition: { calories: 420, protein: 35, carbs: 38, fat: 14, fiber: 5 },
    popular: true,
  },
  {
    id: '5',
    name: 'Pasta integral con verduras',
    time: 25,
    image: 'https://images.unsplash.com/photo-1676300184847-4ee4030409c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Pasta integral con salsa de tomate casera, espinacas, champiñones y parmesano rallado.',
    nutritionalIndicator: 'Balanceado',
    indicatorColor: 'teal',
    dietTypes: ['vegetariano', 'omnivoro'],
    proteinTypes: ['ninguna'],
    goals: ['balanceado', 'bajo-calorias'],
    tags: ['Vegetariano', 'Balanceado'],
    ingredients: [
      { name: 'Pasta integral', amount: '100g' },
      { name: 'Champiñones', amount: '100g' },
      { name: 'Espinacas baby', amount: '60g' },
      { name: 'Tomate triturado', amount: '150ml' },
      { name: 'Ajo', amount: '2 dientes' },
      { name: 'Parmesano rallado', amount: '20g' },
    ],
    steps: [
      'Cuece la pasta al dente según instrucciones del paquete.',
      'Sofríe el ajo picado en aceite por 1 minuto.',
      'Añade los champiñones y cocina 5 minutos.',
      'Agrega el tomate triturado y cocina 8 minutos a fuego medio.',
      'Mezcla la pasta con la salsa y las espinacas hasta que se marchiten.',
      'Sirve con parmesano rallado.',
    ],
    nutrition: { calories: 350, protein: 15, carbs: 58, fat: 8, fiber: 9 },
  },
  {
    id: '6',
    name: 'Smoothie bowl de proteína',
    time: 10,
    image: 'https://images.unsplash.com/photo-1736752346246-61f4daedfde0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Bowl cremoso de plátano y berries con proteína vegetal, granola crujiente y frutos rojos.',
    nutritionalIndicator: 'Ganancia muscular',
    indicatorColor: 'orange',
    dietTypes: ['vegano', 'vegetariano', 'omnivoro'],
    proteinTypes: ['ninguna'],
    goals: ['ganancia-muscular', 'alto-proteina'],
    tags: ['Vegano', 'Rápido', 'Ganancia muscular'],
    ingredients: [
      { name: 'Plátano congelado', amount: '1 pieza' },
      { name: 'Proteína vegetal en polvo', amount: '30g' },
      { name: 'Leche de almendras', amount: '100ml' },
      { name: 'Berries mixtas', amount: '80g' },
      { name: 'Granola sin azúcar', amount: '30g' },
      { name: 'Semillas de chía', amount: '1 cdta' },
    ],
    steps: [
      'Licúa el plátano congelado con la leche de almendras y proteína.',
      'Vierte en un bowl (la mezcla debe quedar espesa).',
      'Distribuye los toppings: berries, granola y chía.',
      'Sirve de inmediato y disfruta.',
    ],
    nutrition: { calories: 310, protein: 32, carbs: 38, fat: 6, fiber: 7 },
  },
  {
    id: '7',
    name: 'Salmón con quinoa',
    time: 20,
    image: 'https://images.unsplash.com/photo-1615514294706-c287d280e7b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Filete de salmón al horno sobre cama de quinoa con limón, eneldo y espárragos.',
    nutritionalIndicator: 'Alto en proteína',
    indicatorColor: 'blue',
    dietTypes: ['omnivoro'],
    proteinTypes: ['pescado'],
    goals: ['alto-proteina', 'balanceado', 'ganancia-muscular'],
    tags: ['Recomendado para tus objetivos', 'Alto en proteína'],
    ingredients: [
      { name: 'Filete de salmón', amount: '180g' },
      { name: 'Quinoa cocida', amount: '120g' },
      { name: 'Espárragos', amount: '80g' },
      { name: 'Limón', amount: '1 pieza' },
      { name: 'Eneldo fresco', amount: '1 cdta' },
      { name: 'Aceite de oliva', amount: '1 cda' },
    ],
    steps: [
      'Precalienta el horno a 200°C.',
      'Coloca el salmón en una bandeja con aceite, limón y eneldo.',
      'Hornea 12-15 minutos hasta que esté cocido.',
      'Mientras, saltea los espárragos en sartén 3 minutos.',
      'Sirve el salmón sobre la quinoa con los espárragos al lado.',
    ],
    nutrition: { calories: 450, protein: 48, carbs: 28, fat: 16, fiber: 5 },
  },
  {
    id: '8',
    name: 'Burrito de pollo',
    time: 20,
    image: 'https://images.unsplash.com/photo-1707528903720-56f7ef6c000d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Tortilla de trigo rellena de pollo desmenuzado, arroz, frijoles, pico de gallo y aguacate.',
    nutritionalIndicator: 'Balanceado',
    indicatorColor: 'teal',
    dietTypes: ['omnivoro'],
    proteinTypes: ['pollo'],
    goals: ['balanceado', 'ganancia-muscular'],
    tags: ['Rápido', 'Recomendado para tus objetivos'],
    ingredients: [
      { name: 'Pollo desmenuzado', amount: '150g' },
      { name: 'Tortilla de harina grande', amount: '1 pieza' },
      { name: 'Arroz blanco cocido', amount: '80g' },
      { name: 'Frijoles negros', amount: '80g' },
      { name: 'Aguacate', amount: '1/4 pieza' },
      { name: 'Pico de gallo', amount: '3 cdas' },
    ],
    steps: [
      'Calienta el pollo desmenuzado con sal y comino en sartén.',
      'Calienta la tortilla en comal.',
      'Extiende el arroz y frijoles sobre la tortilla.',
      'Agrega el pollo, aguacate y pico de gallo.',
      'Enrolla con cuidado y sirve con salsa a elección.',
    ],
    nutrition: { calories: 480, protein: 34, carbs: 55, fat: 13, fiber: 8 },
  },
  {
    id: '9',
    name: 'Ensalada César vegana',
    time: 15,
    image: 'https://images.unsplash.com/photo-1622205705740-c8ac6eff77d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Versión vegana del clásico César con aderezo de anacardos, crutones caseros y levadura nutricional.',
    nutritionalIndicator: 'Bajo en calorías',
    indicatorColor: 'green',
    dietTypes: ['vegano', 'vegetariano', 'omnivoro'],
    proteinTypes: ['ninguna'],
    goals: ['bajo-calorias', 'balanceado'],
    tags: ['Vegano', 'Bajo en calorías', 'Rápido'],
    ingredients: [
      { name: 'Lechuga romana', amount: '150g' },
      { name: 'Anacardos remojados', amount: '40g' },
      { name: 'Limón', amount: '1 pieza' },
      { name: 'Pan integral', amount: '1 rebanada' },
      { name: 'Levadura nutricional', amount: '1 cda' },
      { name: 'Ajo', amount: '1 diente' },
    ],
    steps: [
      'Licúa anacardos, ajo, limón y levadura nutricional con agua para el aderezo.',
      'Corta el pan en cubos y tuesta en sartén seca.',
      'Trocea la lechuga y mezcla con el aderezo.',
      'Agrega los crutones y sirve de inmediato.',
    ],
    nutrition: { calories: 220, protein: 9, carbs: 22, fat: 10, fiber: 6 },
  },
  {
    id: '10',
    name: 'Steak con papas asadas',
    time: 35,
    image: 'https://images.unsplash.com/photo-1622588653715-49647583b064?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Steak de sirloin al punto perfecto con papas rústicas asadas al romero y ajo.',
    nutritionalIndicator: 'Ganancia muscular',
    indicatorColor: 'orange',
    dietTypes: ['omnivoro'],
    proteinTypes: ['res'],
    goals: ['ganancia-muscular', 'alto-proteina'],
    tags: ['Ganancia muscular', 'Alto en proteína'],
    ingredients: [
      { name: 'Sirloin de res', amount: '250g' },
      { name: 'Papas medianas', amount: '2 piezas' },
      { name: 'Romero fresco', amount: '2 ramas' },
      { name: 'Ajo', amount: '3 dientes' },
      { name: 'Aceite de oliva', amount: '1 cda' },
      { name: 'Sal gruesa y pimienta', amount: 'al gusto' },
    ],
    steps: [
      'Precalienta el horno a 220°C. Corta las papas en cuartos.',
      'Mezcla papas con aceite, romero, ajo, sal y hornea 25 min.',
      'Saca el steak del refrigerador 10 min antes de cocinarlo.',
      'Calienta sartén de hierro y sella el steak 3-4 min por lado.',
      'Deja reposar 5 minutos antes de cortar.',
    ],
    nutrition: { calories: 560, protein: 52, carbs: 35, fat: 22, fiber: 4 },
  },
  {
    id: '11',
    name: 'Bowl de tofu y edamame',
    time: 20,
    image: 'https://images.unsplash.com/photo-1769031240699-e15f4818224a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Bowl asiático con tofu crujiente, edamame, arroz negro, zanahoria rallada y aderezo miso.',
    nutritionalIndicator: 'Alto en proteína',
    indicatorColor: 'blue',
    dietTypes: ['vegano', 'vegetariano', 'omnivoro'],
    proteinTypes: ['ninguna'],
    goals: ['alto-proteina', 'balanceado', 'bajo-calorias'],
    tags: ['Vegano', 'Alto en proteína', 'Recomendado para tus objetivos'],
    ingredients: [
      { name: 'Tofu firme', amount: '180g' },
      { name: 'Edamame cocido', amount: '80g' },
      { name: 'Arroz negro cocido', amount: '100g' },
      { name: 'Zanahoria rallada', amount: '50g' },
      { name: 'Pasta de miso', amount: '1 cda' },
      { name: 'Jengibre fresco', amount: '1 cdta' },
    ],
    steps: [
      'Prensa el tofu para eliminar el exceso de agua y córtalo en cubos.',
      'Dora el tofu en sartén con un poco de aceite y salsa de soya.',
      'Mezcla miso, jengibre y un poco de agua para el aderezo.',
      'Arma el bowl con arroz negro, tofu, edamame y zanahoria.',
      'Vierte el aderezo y sirve.',
    ],
    nutrition: { calories: 340, protein: 26, carbs: 38, fat: 9, fiber: 8 },
  },
  {
    id: '12',
    name: 'Avena proteica con berries',
    time: 10,
    image: 'https://images.unsplash.com/photo-1589391517545-964ad9ac051e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Avena cremosa cocida con leche de avena, proteína vegetal y toppings de frutos rojos y miel.',
    nutritionalIndicator: 'Ganancia muscular',
    indicatorColor: 'orange',
    dietTypes: ['vegano', 'vegetariano', 'omnivoro'],
    proteinTypes: ['ninguna'],
    goals: ['ganancia-muscular', 'balanceado'],
    tags: ['Vegano', 'Rápido', 'Ganancia muscular'],
    ingredients: [
      { name: 'Avena en hojuelas', amount: '80g' },
      { name: 'Leche de avena', amount: '250ml' },
      { name: 'Proteína en polvo', amount: '25g' },
      { name: 'Frutos rojos mixtos', amount: '80g' },
      { name: 'Mantequilla de maní', amount: '1 cda' },
      { name: 'Miel de agave', amount: '1 cdta' },
    ],
    steps: [
      'Cocina la avena con la leche de avena a fuego medio 5 minutos.',
      'Retira del fuego y mezcla con el polvo de proteína.',
      'Vierte en un bowl y agrega la mantequilla de maní.',
      'Termina con los frutos rojos y un chorrito de agave.',
    ],
    nutrition: { calories: 380, protein: 28, carbs: 50, fat: 8, fiber: 7 },
  },
  {
    id: '13',
    name: 'Sopa de lentejas',
    time: 30,
    image: 'https://images.unsplash.com/photo-1724856774356-99331a86866f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Sopa cremosa de lentejas rojas con cúrcuma, comino y un toque de limón. Reconfortante y nutritiva.',
    nutritionalIndicator: 'Balanceado',
    indicatorColor: 'teal',
    dietTypes: ['vegano', 'vegetariano', 'omnivoro'],
    proteinTypes: ['ninguna'],
    goals: ['balanceado', 'bajo-calorias'],
    tags: ['Vegano', 'Balanceado'],
    ingredients: [
      { name: 'Lentejas rojas', amount: '150g' },
      { name: 'Caldo de verduras', amount: '500ml' },
      { name: 'Cebolla', amount: '1/2 pieza' },
      { name: 'Cúrcuma', amount: '1 cdta' },
      { name: 'Comino', amount: '1/2 cdta' },
      { name: 'Limón', amount: '1 pieza' },
    ],
    steps: [
      'Sofríe la cebolla picada hasta dorar.',
      'Añade cúrcuma y comino, cocina 1 minuto.',
      'Agrega lentejas y caldo, lleva a ebullición.',
      'Cocina a fuego medio 20 minutos hasta que las lentejas estén tiernas.',
      'Licúa la mitad para obtener textura cremosa. Sirve con limón.',
    ],
    nutrition: { calories: 290, protein: 18, carbs: 48, fat: 3, fiber: 12 },
  },
  {
    id: '14',
    name: 'Quesadillas de pollo',
    time: 15,
    image: 'https://images.unsplash.com/photo-1673188979255-e08a5791d193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Quesadillas crujientes de tortilla de harina con pollo desmenuzado, queso Oaxaca y jalapeño.',
    nutritionalIndicator: 'Alto en proteína',
    indicatorColor: 'blue',
    dietTypes: ['omnivoro'],
    proteinTypes: ['pollo'],
    goals: ['alto-proteina', 'balanceado'],
    tags: ['Rápido', 'Alto en proteína', 'Recomendado para tus objetivos'],
    ingredients: [
      { name: 'Pollo desmenuzado', amount: '130g' },
      { name: 'Tortillas de harina', amount: '2 piezas' },
      { name: 'Queso Oaxaca', amount: '60g' },
      { name: 'Jalapeño', amount: '1 pieza' },
      { name: 'Crema ácida', amount: '2 cdas' },
      { name: 'Guacamole', amount: '3 cdas' },
    ],
    steps: [
      'Calienta una sartén a fuego medio-alto.',
      'Coloca una tortilla y agrega queso, pollo y jalapeño.',
      'Cubre con la otra tortilla y cocina 2-3 min por lado hasta dorar.',
      'Corta en cuartos y sirve con crema y guacamole.',
    ],
    nutrition: { calories: 420, protein: 36, carbs: 30, fat: 18, fiber: 3 },
  },
];

export function filterRecipes(
  allRecipes: Recipe[],
  dietType: 'omnivoro' | 'vegetariano' | 'vegano',
  proteinPreference: 'pollo' | 'res' | 'cerdo' | 'ninguna',
  restrictions: string[],
  nutritionalGoal: 'alto-proteina' | 'bajo-calorias' | 'balanceado' | 'ganancia-muscular',
  timeFilter: string
): Recipe[] {
  return allRecipes
    .filter((recipe) => {
      if (dietType === 'vegano') return recipe.dietTypes.includes('vegano');
      if (dietType === 'vegetariano')
        return recipe.dietTypes.includes('vegetariano') || recipe.dietTypes.includes('vegano');
      return true;
    })
    .filter((recipe) => !restrictions.some((restriction) => violatesRestriction(recipe, restriction)))
    .filter((recipe) => {
      if (timeFilter === 'rapido') return recipe.time <= 15;
      if (timeFilter === 'medio') return recipe.time <= 30;
      return true;
    })
    .sort((a, b) => {
      const aGoalMatch = a.goals.includes(nutritionalGoal) ? 1 : 0;
      const bGoalMatch = b.goals.includes(nutritionalGoal) ? 1 : 0;
      if (aGoalMatch !== bGoalMatch) return bGoalMatch - aGoalMatch;

      const aProteinScore = proteinAlignmentScore(a, proteinPreference, nutritionalGoal);
      const bProteinScore = proteinAlignmentScore(b, proteinPreference, nutritionalGoal);
      if (aProteinScore !== bProteinScore) return bProteinScore - aProteinScore;

      return a.time - b.time;
    });
}
