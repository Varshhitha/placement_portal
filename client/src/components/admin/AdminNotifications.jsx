import { useState, useEffect } from 'react';
import { api } from '../../api/client';

export default function AdminNotifications() {
  const [users, setUsers] = useState([]);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ userId: '', title: '', message: '', type: 'info' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    Promise.all([api.users.list(), api.notifications.list()])
      .then(([u, n]) => { setUsers(u); setList(n); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const send = async (e) => {
    e.preventDefault();
    if (!form.userId || !form.title || !form.message) return;
    setSending(true);
    try {
      await api.notifications.create(form);
      setForm({ userId: '', title: '', message: '', type: 'info' });
      api.notifications.list().then(setList);
    } catch (err) {
      alert(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">Notifications</h2>
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 mb-6">
        <h3 className="font-semibold text-white mb-4">Send notification</h3>
        <form onSubmit={send} className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm text-slate-400 mb-1">To student</label>
            <select required value={form.userId} onChange={e => setForm(f => ({ ...f, userId: e.target.value }))} className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white">
              <option value="">Select student</option>
              {users.map((u) => <option key={u.id} value={u.id}>{u.name} ({u.email})</option>)}
            </select>
          </div>
          <input required placeholder="Title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" />
          <textarea required placeholder="Message" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" rows={3} />
          <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white">
            <option value="info">Info</option>
            <option value="interview">Interview</option>
            <option value="job">Job</option>
            <option value="reminder">Reminder</option>
          </select>
          <button type="submit" disabled={sending} className="rounded-lg bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 disabled:opacity-50">{sending ? 'Sending...' : 'Send'}</button>
        </form>
      </div>
      <h3 className="font-semibold text-white mb-3">Recent notifications</h3>
      {loading ? <p className="text-slate-400">Loading...</p> : (
        <div className="space-y-2">
          {list.slice(0, 20).map((n) => (
            <div key={n.id} className="rounded-lg border border-slate-700 p-3 text-sm">
              <p className="text-white">{n.title}</p>
              <p className="text-slate-400">{n.message}</p>
              <p className="text-slate-500 text-xs mt-1">To: {n.userId} · {new Date(n.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
