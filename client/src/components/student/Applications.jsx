import { useState, useEffect } from 'react';
import { api } from '../../api/client';

export default function Applications() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.applications.list().then(setList).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? list : list.filter(a => a.status === filter);

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">My Applications</h2>
      <div className="flex flex-wrap gap-2 mb-6">
        {['all', 'applied', 'shortlisted', 'rejected', 'selected'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-lg px-3 py-1.5 text-sm capitalize ${filter === f ? 'bg-primary-500 text-white' : 'bg-slate-700/50 text-slate-400 hover:bg-slate-700'}`}
          >
            {f}
          </button>
        ))}
      </div>
      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <div key={app.id} className="rounded-xl border border-slate-700 bg-slate-800/50 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-white">{app.job?.title}</h3>
                <p className="text-primary-400 text-sm">{app.job?.companyName}</p>
                <p className="text-slate-500 text-xs mt-1">Applied {new Date(app.appliedAt).toLocaleDateString()}</p>
              </div>
              <span className={`px-3 py-1 rounded text-sm badge-${app.status}`}>
                {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
              </span>
            </div>
          ))}
        </div>
      )}
      {!loading && filtered.length === 0 && <p className="text-slate-400">No applications.</p>}
    </div>
  );
}
