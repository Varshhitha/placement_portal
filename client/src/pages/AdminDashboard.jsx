import { Routes, Route, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import AdminHome from '../components/admin/AdminHome';
import AdminJobs from '../components/admin/AdminJobs';
import AdminApplications from '../components/admin/AdminApplications';
import AdminNotifications from '../components/admin/AdminNotifications';
import AdminEvents from '../components/admin/AdminEvents';

export default function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-slate-900">
      <Sidebar onLogout={handleLogout} />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-slate-700/50 bg-slate-800/30 flex items-center justify-between px-6 sticky top-0 z-10">
          <h1 className="text-lg font-medium text-white">Admin Dashboard</h1>
        </header>
        <div className="flex-1 p-6 overflow-auto">
          <Routes>
            <Route index element={<AdminHome />} />
            <Route path="jobs" element={<AdminJobs />} />
            <Route path="applications" element={<AdminApplications />} />
            <Route path="notifications" element={<AdminNotifications />} />
            <Route path="events" element={<AdminEvents />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
