import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';

export default function Layout() {
  return (
    <div className="flex justify-center bg-gray-200 min-h-screen">
      <div className="w-full max-w-md bg-white flex flex-col h-screen overflow-hidden text-gray-900 font-sans relative shadow-2xl">
        <main className="flex-1 overflow-y-auto pb-20 bg-[#f8f9fa]">
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
