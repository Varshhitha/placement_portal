import { useState, useEffect } from 'react';
import { api } from '../../api/client';

export default function AdminEvents() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', date: '', time: '', venue: '', description: '' });
  const [saving, setSaving] = useState(false);

  const load = () => {
    api.events.list().then(setList).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.events.create(form);
      setShowForm(false);
      setForm({ title: '', date: '', time: '', venue: '', description: '' });
      load();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Events</h2>
        <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-primary-500 hover:bg-primary-600 text-white px-4 py-2">
          {showForm ? 'Cancel' : 'Add event'}
        </button>
      </div>
      {showForm && (
        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 mb-6">
          <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
            <input required placeholder="Event title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" />
            <div className="grid grid-cols-2 gap-4">
              <input required type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className="rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" />
              <input placeholder="Time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} className="rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" />
            </div>
            <input placeholder="Venue" value={form.venue} onChange={e => setForm(f => ({ ...f, venue: e.target.value }))} className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" />
            <textarea placeholder="Description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" rows={2} />
            <button type="submit" disabled={saving} className="rounded-lg bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 disabled:opacity-50">{saving ? 'Adding...' : 'Add event'}</button>
          </form>
        </div>
      )}
      {loading ? <p className="text-slate-400">Loading...</p> : (
        <div className="space-y-4">
          {list.map((ev) => (
            <div key={ev.id} className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
              <h3 className="font-semibold text-white">{ev.title}</h3>
              <p className="text-slate-400 text-sm mt-1">{ev.description}</p>
              <p className="text-slate-500 text-xs mt-2">{ev.date} · {ev.time} · {ev.venue}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
