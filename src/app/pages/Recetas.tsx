import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Clock, Star, ChevronRight } from 'lucide-react';
import { useApp, DEFAULT_PROFILE, UserProfile } from '../context/AppContext';
import { recipes, filterRecipes } from '../data/recipes';

const TIME_FILTERS = [
  { label: 'Todos', value: 'todos' },
  { label: '≤15 min', value: 'rapido' },
  { label: '≤30 min', value: 'medio' },
  { label: '+30 min', value: 'largo' },
];

const INDICATOR_STYLES: Record<string, { bg: string; text: string }> = {
  blue:   { bg: 'bg-blue-50',   text: 'text-blue-600' },
  teal:   { bg: 'bg-teal-50',   text: 'text-teal-600' },
  green:  { bg: 'bg-green-50',  text: 'text-green-600' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600' },
};

const TAG_STYLES: Record<string, string> = {
  'Vegetariano':                  'bg-emerald-50 text-emerald-700',
  'Vegano':                       'bg-green-50 text-green-700',
  'Rápido':                       'bg-amber-50 text-amber-700',
  'Alto en proteína':             'bg-blue-50 text-blue-700',
  'Bajo en calorías':             'bg-teal-50 text-teal-700',
  'Balanceado':                   'bg-indigo-50 text-indigo-700',
  'Ganancia muscular':            'bg-orange-50 text-orange-700',
  'Recomendado para tus objetivos': 'bg-rose-50 text-rose-600',
};

export function Recetas() {
  const { profile } = useApp();
  const navigate = useNavigate();
  const [timeFilter, setTimeFilter] = useState('todos');
  const [recommendationView, setRecommendationView] = useState<'personalizadas' | 'base'>('personalizadas');

  const activeProfile: UserProfile = recommendationView === 'base' ? DEFAULT_PROFILE : profile;

  const filtered = filterRecipes(
    recipes,
    activeProfile.dietType,
    activeProfile.proteinPreference,
    activeProfile.restrictions,
    activeProfile.nutritionalGoal,
    timeFilter === 'largo' ? 'cualquiera' : timeFilter
  ).filter(r => timeFilter === 'largo' ? r.time > 30 : true);

  const featuredRecipes = filtered.slice(0, 2);

  const goalLabels: Record<string, string> = {
    'alto-proteina':     'Alto en proteína',
    'bajo-calorias':     'Bajo en calorías',
    'balanceado':        'Balanceado',
    'ganancia-muscular': 'Ganancia muscular',
  };

  const dietLabels: Record<string, string> = {
    'omnivoro':    'Omnívoro',
    'vegetariano': 'Vegetariano',
    'vegano':      'Vegano',
  };

  const firstName = profile.name.split(' ')[0];
  const isPersonalizedView = recommendationView === 'personalizadas';

  return (
    <div className="px-4 pt-6 pb-4">
      {/* Header */}
      <div className="mb-5">
        <p className="text-gray-400 text-sm">Viernes, 27 de marzo</p>
        <h1 className="text-gray-900 mt-0.5" style={{ fontWeight: 700, fontSize: '1.5rem' }}>
          Hola, {firstName} 👋
        </h1>
        <p className="text-gray-500 text-sm mt-0.5">
          Recetas para ti hoy
        </p>
      </div>

      {/* Profile summary pill */}
      <div className="flex items-center gap-2 bg-white rounded-2xl p-3 mb-5 border border-gray-100"
        style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
          <span className="text-orange-600 text-xs" style={{ fontWeight: 700 }}>{profile.avatar}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-500">Tu objetivo</p>
          <p className="text-sm text-gray-800 truncate" style={{ fontWeight: 600 }}>
            {goalLabels[profile.nutritionalGoal]} · {dietLabels[profile.dietType]}
          </p>
        </div>
        <button
          onClick={() => navigate('/perfil')}
          className="text-orange-500 flex items-center gap-0.5 text-xs"
          style={{ fontWeight: 600 }}
        >
          Editar <ChevronRight size={14} />
        </button>
      </div>

      {/* Time filters */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1 no-scrollbar">
        {TIME_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setTimeFilter(f.value)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm transition-all ${
              timeFilter === f.value
                ? 'bg-orange-500 text-white shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200'
            }`}
            style={{ fontWeight: timeFilter === f.value ? 600 : 400 }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* View mode */}
      <div className="bg-white rounded-2xl p-1.5 mb-4 border border-gray-100 flex"
        style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <button
          onClick={() => setRecommendationView('base')}
          className={`flex-1 py-2 rounded-xl text-sm transition-all ${
            recommendationView === 'base'
              ? 'bg-gray-100 text-gray-800'
              : 'text-gray-500'
          }`}
          style={{ fontWeight: recommendationView === 'base' ? 700 : 500 }}
        >
          Base
        </button>
        <button
          onClick={() => setRecommendationView('personalizadas')}
          className={`flex-1 py-2 rounded-xl text-sm transition-all ${
            recommendationView === 'personalizadas'
              ? 'bg-orange-500 text-white'
              : 'text-gray-500'
          }`}
          style={{ fontWeight: recommendationView === 'personalizadas' ? 700 : 500 }}
        >
          Personalizadas
        </button>
      </div>

      <div className={`rounded-2xl px-3 py-2 mb-4 text-xs border ${
        isPersonalizedView
          ? 'bg-orange-50 text-orange-700 border-orange-100'
          : 'bg-gray-50 text-gray-600 border-gray-200'
      }`}>
        {isPersonalizedView
          ? 'Viendo recomendaciones segun tus cambios de perfil guardados.'
          : 'Viendo recomendaciones base (perfil inicial de referencia).'}
      </div>

      {/* Results count */}
      <p className="text-xs text-gray-400 mb-3" style={{ fontWeight: 500 }}>
        {featuredRecipes.length} receta{featuredRecipes.length !== 1 ? 's' : ''} destacada{featuredRecipes.length !== 1 ? 's' : ''}
        {' '}de {filtered.length} resultado{filtered.length !== 1 ? 's' : ''}
      </p>

      {/* Recipe cards */}
      {featuredRecipes.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">🍽️</p>
          <p className="text-gray-600" style={{ fontWeight: 600 }}>Sin recetas disponibles</p>
          <p className="text-gray-400 text-sm mt-1">Prueba cambiando los filtros o tu perfil</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {featuredRecipes.map((recipe) => {
            const isGoalMatch = recipe.goals.includes(activeProfile.nutritionalGoal);
            const indStyle = INDICATOR_STYLES[recipe.indicatorColor] ?? INDICATOR_STYLES.teal;

            return (
              <button
                key={recipe.id}
                onClick={() => navigate(`/receta/${recipe.id}`)}
                className="w-full text-left bg-white rounded-2xl overflow-hidden border border-gray-100 active:scale-[0.99] transition-transform"
                style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
              >
                {/* Image */}
                <div className="relative w-full h-44 overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Time badge */}
                  <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs px-2.5 py-1.5 rounded-full flex items-center gap-1">
                    <Clock size={11} />
                    <span style={{ fontWeight: 600 }}>{recipe.time} min</span>
                  </div>
                  {/* Goal match badge */}
                  {isGoalMatch && (
                    <div className="absolute top-3 left-3 bg-rose-500 text-white text-xs px-2.5 py-1.5 rounded-full flex items-center gap-1">
                      <Star size={10} fill="white" />
                      <span style={{ fontWeight: 600 }}>Para ti</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-gray-900 flex-1" style={{ fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.3 }}>
                      {recipe.name}
                    </h3>
                    <span className={`text-xs px-2.5 py-1 rounded-full shrink-0 ${indStyle.bg} ${indStyle.text}`}
                      style={{ fontWeight: 600 }}>
                      {recipe.nutritionalIndicator}
                    </span>
                  </div>

                  <p className="text-gray-400 text-xs mb-3" style={{ lineHeight: 1.5 }}>
                    {recipe.description.slice(0, 80)}...
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {recipe.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className={`text-[11px] px-2.5 py-0.5 rounded-full ${TAG_STYLES[tag] ?? 'bg-gray-100 text-gray-600'}`}
                        style={{ fontWeight: 500 }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Macros mini */}
                  <div className="mt-3 flex gap-3 pt-3 border-t border-gray-50">
                    <div className="text-center">
                      <p className="text-gray-800 text-xs" style={{ fontWeight: 700 }}>{recipe.nutrition.calories}</p>
                      <p className="text-gray-400 text-[10px]">kcal</p>
                    </div>
                    <div className="text-center">
                      <p className="text-blue-600 text-xs" style={{ fontWeight: 700 }}>{recipe.nutrition.protein}g</p>
                      <p className="text-gray-400 text-[10px]">proteína</p>
                    </div>
                    <div className="text-center">
                      <p className="text-amber-600 text-xs" style={{ fontWeight: 700 }}>{recipe.nutrition.carbs}g</p>
                      <p className="text-gray-400 text-[10px]">carbos</p>
                    </div>
                    <div className="text-center">
                      <p className="text-rose-500 text-xs" style={{ fontWeight: 700 }}>{recipe.nutrition.fat}g</p>
                      <p className="text-gray-400 text-[10px]">grasas</p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}