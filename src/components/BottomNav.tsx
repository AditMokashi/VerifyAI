import { NavLink } from 'react-router-dom';
import { Home, ClipboardList, FileText, User } from 'lucide-react';

export default function BottomNav() {
  const navItems = [
    { to: '/home', icon: Home, label: 'HOME' },
    { to: '/report/locked', icon: ClipboardList, label: 'AUDITS' },
    { to: '/report/unlocked', icon: FileText, label: 'REPORTS' },
    { to: '/profile', icon: User, label: 'PROFILE' },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 text-[10px] font-bold tracking-wider ${
                isActive ? 'text-[#ea580c]' : 'text-gray-400'
              }`
            }
          >
            <Icon size={22} strokeWidth={2.5} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
