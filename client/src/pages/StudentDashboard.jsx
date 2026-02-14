import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import NotificationPanel from '../components/NotificationPanel';
import DashboardHome from '../components/student/DashboardHome';
import Profile from '../components/student/Profile';
import Resume from '../components/student/Resume';
import Jobs from '../components/student/Jobs';
import Applications from '../components/student/Applications';
import Notifications from '../components/student/Notifications';
import Events from '../components/student/Events';

export default function StudentDashboard() {
  const { user, logout } = useAuth();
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
          <h1 className="text-lg font-medium text-white">Student Dashboard</h1>
          <NotificationPanel />
        </header>
        <div className="flex-1 p-6 overflow-auto">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="profile" element={<Profile />} />
            <Route path="resume" element={<Resume />} />
            <Route path="jobs" element={<Jobs />} />
            <Route path="applications" element={<Applications />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="events" element={<Events />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
