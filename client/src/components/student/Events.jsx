import { useState, useEffect } from 'react';
import { api } from '../../api/client';

export default function Events() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.events.list().then(setList).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">Upcoming Events</h2>
      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {list.map((ev) => (
            <div key={ev.id} className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
              <h3 className="font-semibold text-white">{ev.title}</h3>
              <p className="text-slate-400 text-sm mt-1">{ev.description}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500">
                <span>📅 {ev.date}</span>
                <span>🕐 {ev.time}</span>
                <span>📍 {ev.venue}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      {!loading && list.length === 0 && <p className="text-slate-400">No upcoming events.</p>}
    </div>
  );
}
