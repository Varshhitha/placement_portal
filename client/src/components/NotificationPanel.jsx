import { useState, useEffect } from 'react';
import { api } from '../api/client';

const typeIcon = { interview: '📅', job: '💼', recruiter: '👁', reminder: '⏰', info: 'ℹ️' };

export default function NotificationPanel() {
  const [list, setList] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchNotifs = () => {
    api.notifications.list().then(setList).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchNotifs(); }, []);
  const unread = list.filter(n => !n.read);

  const markRead = (id) => {
    api.notifications.markRead(id).then(() => {
      setList(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    }).catch(() => {});
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-lg hover:bg-slate-700/50 text-slate-300 transition"
        aria-label="Notifications"
      >
        <span className="text-xl">🔔</span>
        {unread.length > 0 && (
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary-500 text-[10px] font-medium text-white flex items-center justify-center">
            {unread.length > 9 ? '9+' : unread.length}
          </span>
        )}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-80 max-h-96 overflow-auto rounded-xl border border-slate-700 bg-slate-800 shadow-xl z-20 animate-slide-up">
            <div className="p-3 border-b border-slate-700 flex items-center justify-between sticky top-0 bg-slate-800">
              <h3 className="font-medium text-white">Notifications</h3>
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <div className="max-h-72 overflow-auto">
              {loading ? (
                <div className="p-4 text-center text-slate-400 text-sm">Loading...</div>
              ) : list.length === 0 ? (
                <div className="p-4 text-center text-slate-400 text-sm">No notifications</div>
              ) : (
                list.slice(0, 15).map((n) => (
                  <div
                    key={n.id}
                    onClick={() => { markRead(n.id); setOpen(false); }}
                    className={`p-3 border-b border-slate-700/50 hover:bg-slate-700/30 cursor-pointer ${!n.read ? 'bg-primary-500/5' : ''}`}
                  >
                    <div className="flex gap-2">
                      <span>{typeIcon[n.type] || 'ℹ️'}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{n.title}</p>
                        <p className="text-xs text-slate-400 line-clamp-2">{n.message}</p>
                        <p className="text-xs text-slate-500 mt-1">{new Date(n.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
