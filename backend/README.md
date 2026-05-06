# Alacena Backend

Backend NestJS para la app de recetas Alacena. Integra Spoonacular API (gratis).

## Setup

```bash
cd backend
npm install
```

## Configuración

```bash
cp .env.example .env
# Edita .env y agrega tu API key de Spoonacular
```

Obtén tu API key gratis en: https://spoonacular.com/food-api/pricing (150 requests/día)

## Iniciar

```bash
npm run start:dev
```

- API: http://localhost:3000
- Swagger: http://localhost:3000/api/docs

## Endpoint Principal

### POST /recipes/search

Busca recetas según preferencias nutricionales del usuario.

**Body:**
```json
{
  "minProtein": 30,
  "maxCalories": 500,
  "maxCarbs": 50,
  "dietType": "vegetariano",
  "proteinPreference": "ninguna",
  "restrictions": ["no-gluten"],
  "timeAvailable": 30,
  "number": 10
}
```

**Response:**
```json
[
  {
    "id": 123,
    "title": "Chicken Salad",
    "image": "https://...",
    "readyInMinutes": 25,
    "servings": 2,
    "nutrition": {
      "calories": 350,
      "protein": 35,
      "carbs": 12,
      "fat": 18
    },
    "diets": ["gluten free", "dairy free"],
    "dishTypes": ["lunch", "salad"]
  }
]
```
