import { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp, UserProfile, MACRO_GOALS } from '../context/AppContext';

type DietType = 'omnivoro' | 'vegetariano' | 'vegano';
type ProteinPreference = 'pollo' | 'res' | 'cerdo' | 'ninguna';
type NutritionalGoal = 'alto-proteina' | 'bajo-calorias' | 'balanceado' | 'ganancia-muscular';
type TimePreference = 'rapido' | 'medio' | 'cualquiera';

const DIET_OPTIONS: { value: DietType; label: string; emoji: string }[] = [
  { value: 'omnivoro',    label: 'Omnívoro',    emoji: '🍖' },
  { value: 'vegetariano', label: 'Vegetariano', emoji: '🥗' },
  { value: 'vegano',      label: 'Vegano',      emoji: '🌱' },
];

const PROTEIN_OPTIONS: { value: ProteinPreference; label: string; emoji: string }[] = [
  { value: 'pollo',   label: 'Pollo',   emoji: '🐔' },
  { value: 'res',     label: 'Res',     emoji: '🥩' },
  { value: 'cerdo',   label: 'Cerdo',   emoji: '🐷' },
  { value: 'ninguna', label: 'Ninguna', emoji: '🥦' },
];

const GOAL_OPTIONS: { value: NutritionalGoal; label: string; desc: string; emoji: string; color: string }[] = [
  { value: 'alto-proteina',     label: 'Alto en proteína',  desc: '150g prot / día',  emoji: '💪', color: 'blue' },
  { value: 'bajo-calorias',     label: 'Bajo en calorías',  desc: '1800 kcal / día',  emoji: '📉', color: 'green' },
  { value: 'balanceado',        label: 'Balanceado',        desc: '120g prot / día',  emoji: '⚖️', color: 'teal' },
  { value: 'ganancia-muscular', label: 'Ganancia muscular', desc: '180g prot / día',  emoji: '🔥', color: 'orange' },
];

const TIME_OPTIONS: { value: TimePreference; label: string; sub: string }[] = [
  { value: 'rapido',     label: '⚡ Rápido',    sub: 'Menos de 15 min' },
  { value: 'medio',      label: '🕐 Normal',    sub: 'Menos de 30 min' },
  { value: 'cualquiera', label: '🍳 Cualquiera', sub: 'Sin límite' },
];

const RESTRICTION_OPTIONS = [
  { value: 'no-pescado',   label: 'Sin pescado',   emoji: '🚫🐟' },
  { value: 'no-gluten',    label: 'Sin gluten',    emoji: '🚫🌾' },
  { value: 'no-lacteos',   label: 'Sin lácteos',   emoji: '🚫🥛' },
];

const GOAL_COLORS: Record<string, { border: string; bg: string; text: string }> = {
  blue:   { border: 'border-blue-400',   bg: 'bg-blue-50',   text: 'text-blue-600' },
  green:  { border: 'border-green-400',  bg: 'bg-green-50',  text: 'text-green-600' },
  teal:   { border: 'border-teal-400',   bg: 'bg-teal-50',   text: 'text-teal-600' },
  orange: { border: 'border-orange-400', bg: 'bg-orange-50', text: 'text-orange-600' },
};

interface MacroBarProps {
  label: string;
  consumed: number;
  goal: number;
  unit: string;
  color: string;
}

function MacroBar({ label, consumed, goal, unit, color }: MacroBarProps) {
  const pct = Math.min((consumed / goal) * 100, 100);
  const barColors: Record<string, string> = {
    blue:   'bg-blue-500',
    amber:  'bg-amber-500',
    rose:   'bg-rose-500',
    green:  'bg-green-500',
  };
  const textColors: Record<string, string> = {
    blue:  'text-blue-600',
    amber: 'text-amber-600',
    rose:  'text-rose-600',
    green: 'text-green-600',
  };

  let statusColor = barColors[color];
  if (pct >= 100) statusColor = 'bg-emerald-500';

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-gray-700" style={{ fontWeight: 600 }}>{label}</span>
        <div className="flex items-center gap-1">
          <span className={`text-sm ${textColors[color]}`} style={{ fontWeight: 700 }}>
            {consumed}{unit}
          </span>
          <span className="text-xs text-gray-400">/ {goal}{unit}</span>
        </div>
      </div>
      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${statusColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-end mt-0.5">
        <span className="text-[10px] text-gray-400">
          {pct >= 100
            ? '✓ Meta alcanzada'
            : `${Math.round(pct)}% de tu meta`}
        </span>
      </div>
    </div>
  );
}

export function Perfil() {
  const { profile, setProfile, consumedMacros } = useApp();

  const [local, setLocal] = useState<UserProfile>({ ...profile });
  const [saved, setSaved] = useState(false);
  const [showRestrictions, setShowRestrictions] = useState(false);

  const macroGoals = MACRO_GOALS[local.nutritionalGoal];

  const handleSave = () => {
    setProfile(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const toggleRestriction = (value: string) => {
    setLocal((prev) => ({
      ...prev,
      restrictions: prev.restrictions.includes(value)
        ? prev.restrictions.filter((r) => r !== value)
        : [...prev.restrictions, value],
    }));
  };

  const initials = local.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-white px-4 pt-8 pb-6 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center shadow-md">
            <span className="text-white text-xl" style={{ fontWeight: 700 }}>{initials}</span>
          </div>
          <div>
            <h1 className="text-gray-900" style={{ fontWeight: 700, fontSize: '1.25rem' }}>{local.name}</h1>
            <p className="text-gray-400 text-sm mt-0.5">Configuración de perfil</p>
          </div>
        </div>
      </div>

      <div className="px-4 pt-5 flex flex-col gap-5">

        {/* === MACRONUTRIENTES HOY === */}
        <section className="bg-white rounded-2xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-gray-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>📊 Macros de hoy</h2>
              <p className="text-gray-400 text-xs mt-0.5">Progreso hacia tu meta diaria</p>
            </div>
            <span className="text-[10px] bg-orange-50 text-orange-600 px-2 py-1 rounded-full" style={{ fontWeight: 600 }}>
              Meta: {GOAL_OPTIONS.find(g => g.value === local.nutritionalGoal)?.label}
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <MacroBar
              label="Proteína"
              consumed={consumedMacros.protein}
              goal={macroGoals.protein}
              unit="g"
              color="blue"
            />
            <MacroBar
              label="Carbohidratos"
              consumed={consumedMacros.carbs}
              goal={macroGoals.carbs}
              unit="g"
              color="amber"
            />
            <MacroBar
              label="Grasas"
              consumed={consumedMacros.fat}
              goal={macroGoals.fat}
              unit="g"
              color="rose"
            />
            <MacroBar
              label="Fibra"
              consumed={consumedMacros.fiber}
              goal={macroGoals.fiber}
              unit="g"
              color="green"
            />
          </div>

          <div className="mt-4 pt-3 border-t border-gray-50 flex gap-3">
            <div className="flex-1 text-center bg-gray-50 rounded-xl py-2">
              <p className="text-gray-800 text-sm" style={{ fontWeight: 700 }}>
                {consumedMacros.protein * 4 + consumedMacros.carbs * 4 + consumedMacros.fat * 9}
              </p>
              <p className="text-gray-400 text-[10px]">kcal consumidas</p>
            </div>
            <div className="flex-1 text-center bg-orange-50 rounded-xl py-2">
              <p className="text-orange-600 text-sm" style={{ fontWeight: 700 }}>
                {Math.max(0, macroGoals.protein * 4 + macroGoals.carbs * 4 + macroGoals.fat * 9 - (consumedMacros.protein * 4 + consumedMacros.carbs * 4 + consumedMacros.fat * 9))}
              </p>
              <p className="text-gray-400 text-[10px]">kcal restantes</p>
            </div>
          </div>
        </section>

        {/* === TIPO DE DIETA === */}
        <section className="bg-white rounded-2xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <h2 className="text-gray-900 mb-3" style={{ fontWeight: 700, fontSize: '0.95rem' }}>🥗 Tipo de dieta</h2>
          <div className="flex gap-2">
            {DIET_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setLocal(p => ({ ...p, dietType: opt.value }))}
                className={`flex-1 py-2.5 px-2 rounded-xl text-sm flex flex-col items-center gap-1 border-2 transition-all ${
                  local.dietType === opt.value
                    ? 'border-orange-400 bg-orange-50'
                    : 'border-transparent bg-gray-50 text-gray-500'
                }`}
              >
                <span className="text-lg">{opt.emoji}</span>
                <span className={local.dietType === opt.value ? 'text-orange-700' : 'text-gray-600'}
                  style={{ fontWeight: local.dietType === opt.value ? 700 : 400, fontSize: '0.75rem' }}>
                  {opt.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* === PROTEÍNA PREFERIDA === */}
        <section className="bg-white rounded-2xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <h2 className="text-gray-900 mb-1" style={{ fontWeight: 700, fontSize: '0.95rem' }}>🐾 Preferencia de proteína</h2>
          <p className="text-gray-400 text-xs mb-3">¿Qué proteína animal prefieres?</p>
          <div className="grid grid-cols-2 gap-2">
            {PROTEIN_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setLocal(p => ({ ...p, proteinPreference: opt.value }))}
                className={`py-2.5 px-3 rounded-xl text-sm flex items-center gap-2 border-2 transition-all ${
                  local.proteinPreference === opt.value
                    ? 'border-orange-400 bg-orange-50'
                    : 'border-transparent bg-gray-50'
                }`}
              >
                <span className="text-base">{opt.emoji}</span>
                <span className={local.proteinPreference === opt.value ? 'text-orange-700' : 'text-gray-600'}
                  style={{ fontWeight: local.proteinPreference === opt.value ? 700 : 400, fontSize: '0.82rem' }}>
                  {opt.label}
                </span>
                {local.proteinPreference === opt.value && (
                  <span className="ml-auto"><Check size={14} className="text-orange-500" /></span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* === META NUTRICIONAL === */}
        <section className="bg-white rounded-2xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <h2 className="text-gray-900 mb-1" style={{ fontWeight: 700, fontSize: '0.95rem' }}>🎯 Meta nutricional</h2>
          <p className="text-gray-400 text-xs mb-3">Esto afecta tus recomendaciones y metas de macros</p>
          <div className="flex flex-col gap-2">
            {GOAL_OPTIONS.map((opt) => {
              const colors = GOAL_COLORS[opt.color];
              const isSelected = local.nutritionalGoal === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => setLocal(p => ({ ...p, nutritionalGoal: opt.value }))}
                  className={`w-full py-3 px-4 rounded-xl text-left flex items-center gap-3 border-2 transition-all ${
                    isSelected ? `${colors.border} ${colors.bg}` : 'border-gray-100 bg-gray-50'
                  }`}
                >
                  <span className="text-xl">{opt.emoji}</span>
                  <div className="flex-1">
                    <p className={`text-sm ${isSelected ? colors.text : 'text-gray-700'}`}
                      style={{ fontWeight: isSelected ? 700 : 500 }}>
                      {opt.label}
                    </p>
                    <p className="text-xs text-gray-400">{opt.desc}</p>
                  </div>
                  {isSelected && <Check size={16} className={colors.text} />}
                </button>
              );
            })}
          </div>
        </section>

        {/* === TIEMPO DISPONIBLE === */}
        <section className="bg-white rounded-2xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <h2 className="text-gray-900 mb-3" style={{ fontWeight: 700, fontSize: '0.95rem' }}>⏱️ Tiempo disponible</h2>
          <div className="flex flex-col gap-2">
            {TIME_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setLocal(p => ({ ...p, timePreference: opt.value }))}
                className={`w-full py-3 px-4 rounded-xl text-left flex items-center justify-between border-2 transition-all ${
                  local.timePreference === opt.value
                    ? 'border-orange-400 bg-orange-50'
                    : 'border-transparent bg-gray-50'
                }`}
              >
                <div>
                  <p className={`text-sm ${local.timePreference === opt.value ? 'text-orange-700' : 'text-gray-700'}`}
                    style={{ fontWeight: local.timePreference === opt.value ? 700 : 500 }}>
                    {opt.label}
                  </p>
                  <p className="text-xs text-gray-400">{opt.sub}</p>
                </div>
                {local.timePreference === opt.value && <Check size={16} className="text-orange-500" />}
              </button>
            ))}
          </div>
        </section>

        {/* === RESTRICCIONES === */}
        <section className="bg-white rounded-2xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <button
            className="w-full flex items-center justify-between"
            onClick={() => setShowRestrictions(!showRestrictions)}
          >
            <h2 className="text-gray-900" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
              🚫 Restricciones alimentarias
              {local.restrictions.length > 0 && (
                <span className="ml-2 text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full" style={{ fontWeight: 600 }}>
                  {local.restrictions.length}
                </span>
              )}
            </h2>
            {showRestrictions ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
          </button>

          {showRestrictions && (
            <div className="mt-3 flex flex-col gap-2">
              {RESTRICTION_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => toggleRestriction(opt.value)}
                  className={`w-full py-3 px-4 rounded-xl text-left flex items-center justify-between border-2 transition-all ${
                    local.restrictions.includes(opt.value)
                      ? 'border-red-300 bg-red-50'
                      : 'border-transparent bg-gray-50'
                  }`}
                >
                  <span className={`text-sm ${local.restrictions.includes(opt.value) ? 'text-red-700' : 'text-gray-700'}`}
                    style={{ fontWeight: local.restrictions.includes(opt.value) ? 600 : 400 }}>
                    {opt.emoji} {opt.label}
                  </span>
                  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                    local.restrictions.includes(opt.value) ? 'bg-red-400 border-red-400' : 'border-gray-300'
                  }`}>
                    {local.restrictions.includes(opt.value) && <Check size={12} className="text-white" />}
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* === SAVE BUTTON === */}
        <button
          onClick={handleSave}
          className={`w-full py-4 rounded-2xl text-white transition-all shadow-md ${
            saved
              ? 'bg-emerald-500 shadow-emerald-200'
              : 'bg-orange-500 shadow-orange-200 active:scale-[0.98]'
          }`}
          style={{ fontWeight: 700, fontSize: '1rem' }}
        >
          {saved ? '✓ ¡Cambios guardados! Las recetas se actualizaron' : 'Guardar cambios'}
        </button>

        {!saved && (
          <p className="text-center text-xs text-gray-400 -mt-3 pb-2">
            Las recetas se actualizarán automáticamente según tu perfil
          </p>
        )}
      </div>
    </div>
  );
}
