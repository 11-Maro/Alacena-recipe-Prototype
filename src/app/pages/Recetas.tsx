import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Clock, Star, Search, Settings } from 'lucide-react';
import { useApp, UserProfile, MACRO_GOALS } from '../context/AppContext';
import { recipes, filterRecipes } from '../data/recipes';
import { MacroBar } from '../components/MacroBar';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../components/ui/sheet';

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
  const { profile, consumedMacros } = useApp();
  const navigate = useNavigate();
  const [timeFilter, setTimeFilter] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const activeProfile: UserProfile = profile;
  const macroGoals = MACRO_GOALS[activeProfile.nutritionalGoal];

  let filtered = filterRecipes(
    recipes,
    activeProfile.dietType,
    activeProfile.proteinPreference,
    activeProfile.restrictions,
    activeProfile.nutritionalGoal,
    timeFilter === 'largo' ? 'cualquiera' : timeFilter
  ).filter(r => timeFilter === 'largo' ? r.time > 30 : true);

  if (searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter((r) => 
      r.name.toLowerCase().includes(q) || 
      r.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  const featuredRecipes = filtered.slice(0, 2);

  const goalLabels: Record<string, string> = {
    'alto-proteina':     'Alto en proteína',
    'bajo-calorias':     'Bajo en calorías',
    'balanceado':        'Balanceado',
    'ganancia-muscular': 'Ganancia muscular',
  };

  const firstName = profile.name.split(' ')[0];
  const initials = profile.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const currentDateRaw = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const currentDate = currentDateRaw.charAt(0).toUpperCase() + currentDateRaw.slice(1);

  return (
    <div className="px-4 pt-6 pb-4">
      {/* Header */}
      <div className="flex justify-between items-start mb-5">
        <div>
          <p className="text-gray-400 text-sm">{currentDate}</p>
          <h1 className="text-gray-900 mt-0.5" style={{ fontWeight: 700, fontSize: '1.5rem' }}>
            Hola, {firstName} 👋
          </h1>
          <p className="text-gray-500 text-sm mt-0.5">
            Recetas para ti hoy
          </p>
        </div>

        {/* Profile Avatar Trigger & Sheet */}
        <Sheet>
          <SheetTrigger asChild>
            <button className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 border border-emerald-200 shadow-sm active:scale-95 transition-transform">
              <span className="text-emerald-700 text-sm" style={{ fontWeight: 700 }}>{initials}</span>
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[350px] p-0 flex flex-col pt-10">
            <SheetHeader className="px-6 pb-4 border-b border-gray-100">
              <SheetTitle className="text-left">Tu progreso</SheetTitle>
            </SheetHeader>
            
            <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-6">
              {/* === MACRONUTRIENTES HOY === */}
              <div className="flex flex-col gap-4">
                <MacroBar label="Proteína" consumed={consumedMacros.protein} goal={macroGoals.protein} unit="g" color="blue" />
                <MacroBar label="Carbohidratos" consumed={consumedMacros.carbs} goal={macroGoals.carbs} unit="g" color="amber" />
                <MacroBar label="Grasas" consumed={consumedMacros.fat} goal={macroGoals.fat} unit="g" color="rose" />
                <MacroBar label="Fibra" consumed={consumedMacros.fiber} goal={macroGoals.fiber} unit="g" color="green" />
              </div>

              <div className="pt-4 border-t border-gray-50 flex gap-3">
                <div className="flex-1 text-center bg-gray-50 rounded-xl py-2">
                  <p className="text-gray-800 text-sm" style={{ fontWeight: 700 }}>
                    {consumedMacros.protein * 4 + consumedMacros.carbs * 4 + consumedMacros.fat * 9}
                  </p>
                  <p className="text-gray-400 text-[10px]">kcal consumidas</p>
                </div>
                <div className="flex-1 text-center bg-emerald-50 rounded-xl py-2">
                  <p className="text-emerald-600 text-sm" style={{ fontWeight: 700 }}>
                    {Math.max(0, macroGoals.protein * 4 + macroGoals.carbs * 4 + macroGoals.fat * 9 - (consumedMacros.protein * 4 + consumedMacros.carbs * 4 + consumedMacros.fat * 9))}
                  </p>
                  <p className="text-gray-400 text-[10px]">kcal restantes</p>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-100">
              <button
                onClick={() => navigate('/perfil')}
                className="w-full flex items-center justify-center py-3 rounded-xl bg-emerald-600 text-white font-semibold flex gap-2 active:scale-[0.98] transition-transform"
                style={{ fontWeight: 600 }}
              >
                <Settings size={18} />
                Configuración
              </button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Profile summary banner */}
      <div className="flex items-center gap-2 bg-emerald-50/50 rounded-2xl p-3 mb-5 border border-emerald-100"
        style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
        <div className="flex-1 min-w-0 flex items-center justify-between">
          <span className="text-sm text-emerald-800 truncate" style={{ fontWeight: 600 }}>
            Objetivo actual: {goalLabels[profile.nutritionalGoal]}
          </span>
          <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full" style={{ fontWeight: 600 }}>
            Para ti
          </span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-5 flex items-center">
        <Search className="absolute left-3 text-gray-400" size={18} />
        <input 
          type="text"
          placeholder="Buscar recetas por nombre o categoría..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
        />
      </div>

      {/* Time filters */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1 no-scrollbar">
        {TIME_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setTimeFilter(f.value)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm transition-all ${
              timeFilter === f.value
                ? 'bg-emerald-600 text-white shadow-sm border-transparent'
                : 'bg-white text-gray-600 border border-gray-200'
            }`}
            style={{ fontWeight: timeFilter === f.value ? 600 : 400 }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-xs text-gray-400 mb-3" style={{ fontWeight: 500 }}>
        {filtered.length} receta{filtered.length !== 1 ? 's' : ''} recomendada{filtered.length !== 1 ? 's' : ''} de {recipes.length} totales
      </p>

      {/* Recipe cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">🍽️</p>
          <p className="text-gray-600" style={{ fontWeight: 600 }}>Sin recetas para buscar</p>
          <p className="text-gray-400 text-sm mt-1">Prueba cambiando tu búsqueda</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((recipe) => {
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
                    <div className="absolute top-3 left-3 bg-emerald-500 text-white text-xs px-2.5 py-1.5 rounded-full flex items-center gap-1">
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