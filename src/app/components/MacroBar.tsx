import React from 'react';

interface MacroBarProps {
  label: string;
  consumed: number;
  goal: number;
  unit: string;
  color: string;
}

export function MacroBar({ label, consumed, goal, unit, color }: MacroBarProps) {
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