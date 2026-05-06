import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Clock, Check, ChefHat, Star } from 'lucide-react';
import { recipes } from '../data/recipes';
import { useApp } from '../context/AppContext';

const INDICATOR_STYLES: Record<string, { bg: string; text: string }> = {
  blue:   { bg: 'bg-blue-100',   text: 'text-blue-700' },
  teal:   { bg: 'bg-teal-100',   text: 'text-teal-700' },
  green:  { bg: 'bg-green-100',  text: 'text-green-700' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-700' },
};

export function DetalleReceta() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { profile, addRecientementeVisto } = useApp();

  const recipe = recipes.find((r) => r.id === id);
  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);
  const [cooking, setCooking] = useState(false);
  const [done, setDone] = useState(false);

  // Registrar receta visitada
  useEffect(() => {
    if (id) {
      addRecientementeVisto(id);
    }
  }, [id, addRecientementeVisto]);

  if (!recipe) {
    return (
      <div className="flex flex-col items-center justify-center h-64 px-8 text-center">
        <p className="text-4xl mb-3">😕</p>
        <p className="text-gray-600" style={{ fontWeight: 600 }}>Receta no encontrada</p>
        <button onClick={() => navigate('/')} className="mt-4 text-orange-500 text-sm" style={{ fontWeight: 600 }}>
          ← Volver a recetas
        </button>
      </div>
    );
  }

  const isGoalMatch = recipe.goals.includes(profile.nutritionalGoal);
  const indStyle = INDICATOR_STYLES[recipe.indicatorColor] ?? INDICATOR_STYLES.teal;
  const allChecked = checkedIngredients.length === recipe.ingredients.length;

  const toggleIngredient = (name: string) => {
    setCheckedIngredients((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name]
    );
  };

  const handleCook = () => {
    setCooking(true);
    setTimeout(() => {
      setCooking(false);
      setDone(true);
    }, 1500);
  };

  const macroRows = [
    { label: 'Calorías',      value: `${recipe.nutrition.calories} kcal`, color: 'text-gray-700', bg: 'bg-gray-50' },
    { label: 'Proteína',      value: `${recipe.nutrition.protein}g`,       color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Carbohidratos', value: `${recipe.nutrition.carbs}g`,          color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Grasas',        value: `${recipe.nutrition.fat}g`,            color: 'text-rose-500', bg: 'bg-rose-50' },
    { label: 'Fibra',         value: `${recipe.nutrition.fiber}g`,          color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="pb-4">
      {/* Hero image */}
      <div className="relative w-full h-64 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30"
        >
          <ArrowLeft size={18} className="text-white" />
        </button>

        {/* Badges on image */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
          <div className="bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <Clock size={12} />
            <span style={{ fontWeight: 600 }}>{recipe.time} min</span>
          </div>
          {isGoalMatch && (
            <div className="bg-rose-500 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <Star size={10} fill="white" />
              <span style={{ fontWeight: 600 }}>Para tus objetivos</span>
            </div>
          )}
        </div>

        {/* Title on image bottom */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
          <h1 className="text-white" style={{ fontWeight: 800, fontSize: '1.4rem', lineHeight: 1.2 }}>
            {recipe.name}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pt-4 flex flex-col gap-5">

        {/* Tags + indicator */}
        <div className="flex flex-wrap gap-2">
          <span className={`text-xs px-3 py-1.5 rounded-full ${indStyle.bg} ${indStyle.text}`}
            style={{ fontWeight: 600 }}>
            {recipe.nutritionalIndicator}
          </span>
          {recipe.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs px-3 py-1.5 rounded-full bg-gray-100 text-gray-600" style={{ fontWeight: 500 }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm" style={{ lineHeight: 1.6 }}>
          {recipe.description}
        </p>

        {/* Nutrition grid */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <h2 className="text-gray-900 mb-3" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
            📊 Información nutricional
          </h2>
          <div className="grid grid-cols-5 gap-2">
            {macroRows.map((row) => (
              <div key={row.label} className={`${row.bg} rounded-xl py-3 px-2 text-center`}>
                <p className={`text-sm ${row.color}`} style={{ fontWeight: 700 }}>{row.value}</p>
                <p className="text-[9px] text-gray-400 mt-0.5" style={{ lineHeight: 1.2 }}>{row.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Ingredients */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
              🧺 Ingredientes
            </h2>
            <span className="text-xs text-gray-400">
              {checkedIngredients.length}/{recipe.ingredients.length} listos
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {recipe.ingredients.map((ing) => {
              const checked = checkedIngredients.includes(ing.name);
              return (
                <button
                  key={ing.name}
                  onClick={() => toggleIngredient(ing.name)}
                  className={`flex items-center gap-3 py-2.5 px-3 rounded-xl border transition-all ${
                    checked
                      ? 'border-emerald-200 bg-emerald-50'
                      : 'border-gray-100 bg-gray-50'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                    checked ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300'
                  }`}>
                    {checked && <Check size={11} className="text-white" />}
                  </div>
                  <span className={`text-sm flex-1 text-left ${checked ? 'text-gray-400 line-through' : 'text-gray-700'}`}
                    style={{ fontWeight: 500 }}>
                    {ing.name}
                  </span>
                  <span className="text-xs text-gray-400">{ing.amount}</span>
                </button>
              );
            })}
          </div>
          {allChecked && (
            <p className="text-center text-emerald-600 text-sm mt-3" style={{ fontWeight: 600 }}>
              ✓ ¡Tienes todo listo para cocinar!
            </p>
          )}
        </div>

        {/* Steps */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <h2 className="text-gray-900 mb-3" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
            👨‍🍳 Preparación
          </h2>
          <div className="flex flex-col gap-4">
            {recipe.steps.map((step, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ fontWeight: 700, fontSize: '0.75rem' }}>
                  {idx + 1}
                </div>
                <p className="text-gray-600 text-sm flex-1" style={{ lineHeight: 1.6 }}>
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Cook button */}
        {done ? (
          <div className="w-full py-4 rounded-2xl bg-emerald-500 text-white text-center shadow-md shadow-emerald-200">
            <p style={{ fontWeight: 700, fontSize: '1rem' }}>🎉 ¡Buen provecho!</p>
            <p className="text-emerald-100 text-xs mt-0.5">Disfruta tu comida</p>
          </div>
        ) : (
          <button
            onClick={handleCook}
            disabled={cooking}
            className="w-full py-4 rounded-2xl bg-orange-500 text-white shadow-md shadow-orange-200 active:scale-[0.98] transition-all disabled:opacity-70"
            style={{ fontWeight: 700, fontSize: '1rem' }}
          >
            {cooking ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin">⏳</span> Preparando...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <ChefHat size={18} />
                ¡Cocinar ahora!
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}