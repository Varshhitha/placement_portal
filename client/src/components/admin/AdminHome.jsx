import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client';

export default function AdminHome() {
  const [stats, setStats] = useState({ jobs: 0, applications: 0, students: 0 });

  useEffect(() => {
    Promise.all([api.jobs.list(), api.applications.list(), api.users.list()])
      .then(([jobs, apps, users]) => {
        setStats({ jobs: jobs.length, applications: apps.length, students: users.length });
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-white">Admin Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
          <p className="text-slate-400 text-sm">Active Jobs</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.jobs}</p>
          <Link to="/admin/jobs" className="text-sm text-primary-400 hover:underline mt-2 inline-block">Manage jobs</Link>
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
          <p className="text-slate-400 text-sm">Applications</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.applications}</p>
          <Link to="/admin/applications" className="text-sm text-primary-400 hover:underline mt-2 inline-block">View all</Link>
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
          <p className="text-slate-400 text-sm">Registered Students</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.students}</p>
        </div>
      </div>
    </div>
  );
}
