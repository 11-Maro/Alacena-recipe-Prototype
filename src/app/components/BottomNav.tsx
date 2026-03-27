import { NavLink } from 'react-router';
import { UtensilsCrossed, User } from 'lucide-react';

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-100 flex z-50"
      style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}
    >
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `flex-1 flex flex-col items-center py-3 gap-1 transition-colors ${
            isActive ? 'text-orange-500' : 'text-gray-400'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <UtensilsCrossed size={22} strokeWidth={isActive ? 2.2 : 1.8} />
            <span className="text-[11px]" style={{ fontWeight: isActive ? 600 : 400 }}>
              Recetas
            </span>
          </>
        )}
      </NavLink>

      <NavLink
        to="/perfil"
        className={({ isActive }) =>
          `flex-1 flex flex-col items-center py-3 gap-1 transition-colors ${
            isActive ? 'text-orange-500' : 'text-gray-400'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <User size={22} strokeWidth={isActive ? 2.2 : 1.8} />
            <span className="text-[11px]" style={{ fontWeight: isActive ? 600 : 400 }}>
              Perfil
            </span>
          </>
        )}
      </NavLink>
    </nav>
  );
}
