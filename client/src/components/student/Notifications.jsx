import { useState, useEffect } from 'react';
import { api } from '../../api/client';

const typeIcon = { interview: '📅', job: '💼', recruiter: '👁', reminder: '⏰', info: 'ℹ️' };

export default function Notifications() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.notifications.list().then(setList).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const markRead = (id) => {
    api.notifications.markRead(id).then(() => {
      setList(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    }).catch(() => {});
  };

  return (
    <div className="max-w-2xl animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">Notifications</h2>
      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : (
        <div className="space-y-3">
          {list.map((n) => (
            <div
              key={n.id}
              onClick={() => !n.read && markRead(n.id)}
              className={`rounded-xl border p-4 cursor-pointer transition ${n.read ? 'border-slate-700 bg-slate-800/30' : 'border-primary-500/30 bg-primary-500/5'}`}
            >
              <div className="flex gap-3">
                <span className="text-xl">{typeIcon[n.type] || 'ℹ️'}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white">{n.title}</p>
                  <p className="text-slate-400 text-sm mt-1">{n.message}</p>
                  <p className="text-slate-500 text-xs mt-2">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {!loading && list.length === 0 && <p className="text-slate-400">No notifications.</p>}
    </div>
  );
}
