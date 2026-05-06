import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { recipes } from '../data/recipes';
import { RecipeCarousel } from '../components/RecipeCarousel';

export function Recetas() {
  const { profile, recientementeVistos, recetasGuardadas, addRecientementeVisto } = useApp();
  const navigate = useNavigate();

  const firstName = profile.name.split(' ')[0];

  // Obtener recetas por categoría
  const recetasAltoProteina = recipes.filter(r => r.goals.includes('alto-proteina'));
  const recetasBalanceadas = recipes.filter(r => r.goals.includes('balanceado'));
  const recetasBajoCalorias = recipes.filter(r => r.goals.includes('bajo-calorias'));
  const recetasGananciaMuscular = recipes.filter(r => r.goals.includes('ganancia-muscular'));

  // Obtener recetas recientes, populares y guardadas
  const recetasRecientes = recientementeVistos
    .slice(0, 6)
    .map(id => recipes.find(r => r.id === id))
    .filter(Boolean) as typeof recipes;

  const recetasPopulares = recipes.filter(r => r.popular).slice(0, 6);

  const recetasGuardasList = recetasGuardadas
    .map(id => recipes.find(r => r.id === id))
    .filter(Boolean) as typeof recipes;

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="px-4 pt-6 pb-6 mb-2">
        <p className="text-gray-400 text-sm">Hoy</p>
        <h1 className="text-gray-900 mt-0.5" style={{ fontWeight: 700, fontSize: '1.5rem' }}>
          Hola, {firstName} 👋
        </h1>
        <p className="text-gray-500 text-sm mt-0.5">
          Descubre recetas deliciosas
        </p>
      </div>

      {/* Carruseles */}
      <div className="flex flex-col gap-6 py-6">
        {/* Recién vistos */}
        {recetasRecientes.length > 0 && (
          <RecipeCarousel title="🔥 Recién vistos" recipes={recetasRecientes} />
        )}

        {/* Platos populares */}
        {recetasPopulares.length > 0 && (
          <RecipeCarousel title="⭐ Platos populares" recipes={recetasPopulares} />
        )}

        {/* Recetas guardadas */}
        {recetasGuardasList.length > 0 && (
          <RecipeCarousel title="❤️ Recetas guardadas" recipes={recetasGuardasList} />
        )}

        {/* Por objetivo nutricional */}
        {recetasAltoProteina.length > 0 && (
          <RecipeCarousel title="💪 Alto en proteína" recipes={recetasAltoProteina} />
        )}

        {recetasBalanceadas.length > 0 && (
          <RecipeCarousel title="⚖️ Balanceado" recipes={recetasBalanceadas} />
        )}

        {recetasBajoCalorias.length > 0 && (
          <RecipeCarousel title="📉 Bajo en calorías" recipes={recetasBajoCalorias} />
        )}

        {recetasGananciaMuscular.length > 0 && (
          <RecipeCarousel title="🔥 Ganancia muscular" recipes={recetasGananciaMuscular} />
        )}
      </div>
    </div>
  );
}