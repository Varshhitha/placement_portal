import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const studentNav = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/dashboard/profile', label: 'Profile', icon: '👤' },
  { to: '/dashboard/resume', label: 'Resume', icon: '📄' },
  { to: '/dashboard/jobs', label: 'Jobs', icon: '💼' },
  { to: '/dashboard/applications', label: 'Applications', icon: '📋' },
  { to: '/dashboard/notifications', label: 'Notifications', icon: '🔔' },
  { to: '/dashboard/events', label: 'Events', icon: '📅' },
];

const adminNav = [
  { to: '/admin', label: 'Dashboard', icon: '📊' },
  { to: '/admin/jobs', label: 'Jobs', icon: '💼' },
  { to: '/admin/applications', label: 'Applications', icon: '📋' },
  { to: '/admin/notifications', label: 'Notifications', icon: '🔔' },
  { to: '/admin/events', label: 'Events', icon: '📅' },
];

export default function Sidebar({ onLogout }) {
  const { user, isAdmin } = useAuth();
  const nav = isAdmin ? adminNav : studentNav;
  const base = isAdmin ? '/admin' : '/dashboard';

  return (
    <aside className="w-64 min-h-screen border-r border-slate-700/50 bg-slate-800/50 flex flex-col">
      <div className="p-4 border-b border-slate-700/50">
        <h2 className="font-semibold text-white">Placement Portal</h2>
        <p className="text-xs text-slate-400 mt-0.5">{user?.name}</p>
        <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded bg-primary-500/20 text-primary-300">{user?.role}</span>
      </div>
      <nav className="flex-1 p-3 space-y-0.5">
        {nav.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${isActive ? 'bg-primary-500/20 text-primary-300' : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'}`
            }
          >
            <span>{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-3 border-t border-slate-700/50">
        <NavLink to={isAdmin ? '/dashboard' : '/admin'} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:bg-slate-700/50 hover:text-slate-200">
          <span>{isAdmin ? '👤' : '⚙️'}</span>
          {isAdmin ? 'View as Student' : 'Admin Panel'}
        </NavLink>
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-300 transition mt-0.5">
          <span>🚪</span>
          Logout
        </button>
      </div>
    </aside>
  );
}
