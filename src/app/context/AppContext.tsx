import React, { createContext, useContext, useState } from 'react';

export type DietType = 'omnivoro' | 'vegetariano' | 'vegano';
export type ProteinPreference = 'pollo' | 'res' | 'cerdo' | 'ninguna';
export type NutritionalGoal = 'alto-proteina' | 'bajo-calorias' | 'balanceado' | 'ganancia-muscular';
export type TimePreference = 'rapido' | 'medio' | 'cualquiera';

export interface UserProfile {
  name: string;
  avatar: string;
  dietType: DietType;
  proteinPreference: ProteinPreference;
  restrictions: string[];
  nutritionalGoal: NutritionalGoal;
  timePreference: TimePreference;
}

export interface MacroGoals {
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface ConsumedMacros {
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export const MACRO_GOALS: Record<NutritionalGoal, MacroGoals> = {
  'alto-proteina':      { protein: 150, carbs: 200, fat: 60,  fiber: 30 },
  'bajo-calorias':      { protein: 100, carbs: 150, fat: 45,  fiber: 35 },
  'balanceado':         { protein: 120, carbs: 250, fat: 65,  fiber: 30 },
  'ganancia-muscular':  { protein: 180, carbs: 300, fat: 75,  fiber: 35 },
};

export const DEFAULT_CONSUMED: ConsumedMacros = {
  protein: 85,
  carbs: 140,
  fat: 42,
  fiber: 18,
};

interface AppContextType {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  macroGoals: MacroGoals;
  consumedMacros: ConsumedMacros;
  recientementeVistos: string[];
  recetasGuardadas: string[];
  addRecientementeVisto: (recipeId: string) => void;
  toggleRecetaGuardada: (recipeId: string) => void;
  isRecetaGuardada: (recipeId: string) => boolean;
}

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Ana García',
  avatar: 'AG',
  dietType: 'omnivoro',
  proteinPreference: 'pollo',
  restrictions: [],
  nutritionalGoal: 'balanceado',
  timePreference: 'cualquiera',
};

const AppContext = createContext<AppContextType>({
  profile: DEFAULT_PROFILE,
  setProfile: () => {},
  macroGoals: MACRO_GOALS['balanceado'],
  consumedMacros: DEFAULT_CONSUMED,
  recientementeVistos: [],
  recetasGuardadas: [],
  addRecientementeVisto: () => {},
  toggleRecetaGuardada: () => {},
  isRecetaGuardada: () => false,
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [recientementeVistos, setRecientementeVistos] = useState<string[]>(() => {
    const saved = localStorage.getItem('recientementeVistos');
    return saved ? JSON.parse(saved) : [];
  });
  const [recetasGuardadas, setRecetasGuardadas] = useState<string[]>(() => {
    const saved = localStorage.getItem('recetasGuardadas');
    return saved ? JSON.parse(saved) : [];
  });

  const macroGoals = MACRO_GOALS[profile.nutritionalGoal];

  const addRecientementeVisto = (recipeId: string) => {
    setRecientementeVistos((prev) => {
      const updated = [recipeId, ...prev.filter((id) => id !== recipeId)].slice(0, 10);
      localStorage.setItem('recientementeVistos', JSON.stringify(updated));
      return updated;
    });
  };

  const toggleRecetaGuardada = (recipeId: string) => {
    setRecetasGuardadas((prev) => {
      const updated = prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId];
      localStorage.setItem('recetasGuardadas', JSON.stringify(updated));
      return updated;
    });
  };

  const isRecetaGuardada = (recipeId: string) => recetasGuardadas.includes(recipeId);

  return (
    <AppContext.Provider value={{
      profile,
      setProfile,
      macroGoals,
      consumedMacros: DEFAULT_CONSUMED,
      recientementeVistos,
      recetasGuardadas,
      addRecientementeVisto,
      toggleRecetaGuardada,
      isRecetaGuardada,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
