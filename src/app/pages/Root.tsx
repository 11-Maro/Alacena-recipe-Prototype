import { Outlet } from 'react-router';

export function Root() {
  return (
    <div className="min-h-screen bg-slate-200 flex justify-center">
      <div
        className="relative w-full max-w-[430px] min-h-screen bg-gray-50"
        style={{ boxShadow: '0 0 60px rgba(0,0,0,0.18)' }}
      >
        {/* Page content */}
        <div className="pb-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
