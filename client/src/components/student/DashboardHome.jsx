import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/client';
import JobCard from '../JobCard';

export default function DashboardHome() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ applications: 0, shortlisted: 0, jobs: 0 });
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [events, setEvents] = useState([]);
  const [notifs, setNotifs] = useState([]);

  const load = () => {
    Promise.all([
      api.applications.list(),
      api.jobs.list(),
      api.events.list(),
      api.notifications.list(),
    ]).then(([apps, jobList, evts, n]) => {
      setApplications(apps);
      setJobs(jobList.slice(0, 3));
      setEvents(evts.slice(0, 3));
      setNotifs(n.filter(x => !x.read).slice(0, 5));
      setStats({
        applications: apps.length,
        shortlisted: apps.filter(a => a.status === 'shortlisted' || a.status === 'selected').length,
        jobs: jobList.length,
      });
    }).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const appliedIds = new Set(applications.map(a => a.jobId));

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white">Welcome back, {user?.name?.split(' ')[0]}</h2>
        <p className="text-slate-400 mt-1">Here’s your placement overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
          <p className="text-slate-400 text-sm">Applications</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.applications}</p>
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
          <p className="text-slate-400 text-sm">Shortlisted</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{stats.shortlisted}</p>
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
          <p className="text-slate-400 text-sm">Open Positions</p>
          <p className="text-2xl font-bold text-primary-400 mt-1">{stats.jobs}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Recent Jobs</h3>
            <Link to="/dashboard/jobs" className="text-sm text-primary-400 hover:underline">View all</Link>
          </div>
          <div className="space-y-4">
            {jobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                application={applications.find(a => a.jobId === job.id)}
                onApply={load}
              />
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Upcoming Events</h3>
          <div className="space-y-3">
            {events.map((ev) => (
              <div key={ev.id} className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                <p className="font-medium text-white text-sm">{ev.title}</p>
                <p className="text-xs text-slate-400 mt-1">{ev.date} · {ev.time}</p>
                <p className="text-xs text-slate-500">{ev.venue}</p>
              </div>
            ))}
          </div>
          <Link to="/dashboard/events" className="block mt-3 text-sm text-primary-400 hover:underline">View all events</Link>

          <h3 className="text-lg font-semibold text-white mt-6 mb-4">Recent Notifications</h3>
          <div className="space-y-2">
            {notifs.length === 0 ? (
              <p className="text-slate-500 text-sm">No new notifications</p>
            ) : (
              notifs.map((n) => (
                <div key={n.id} className="rounded-lg bg-slate-800/50 border border-slate-700 p-2">
                  <p className="text-sm text-white truncate">{n.title}</p>
                  <p className="text-xs text-slate-400 truncate">{n.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
