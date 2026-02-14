import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/client';

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({ name: '', branch: '', year: '', cgpa: '', phone: '' });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setForm({
      name: user?.name ?? '',
      branch: user?.branch ?? '',
      year: user?.year ?? '',
      cgpa: user?.cgpa ?? '',
      phone: user?.phone ?? '',
    });
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.users.updateMe(form);
      await refreshUser();
      setMessage('Profile updated successfully.');
    } catch (err) {
      setMessage(err.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">Profile</h2>
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
        <p className="text-slate-400 text-sm mb-4">Email: <span className="text-white">{user?.email}</span></p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Full name</label>
            <input
              value={form.name}
              onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Branch</label>
              <input
                value={form.branch}
                onChange={(e) => setForm(f => ({ ...f, branch: e.target.value }))}
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Year</label>
              <input
                value={form.year}
                onChange={(e) => setForm(f => ({ ...f, year: e.target.value }))}
                placeholder="e.g. Final Year"
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">CGPA</label>
              <input
                value={form.cgpa}
                onChange={(e) => setForm(f => ({ ...f, cgpa: e.target.value }))}
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Phone</label>
              <input
                value={form.phone}
                onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))}
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white"
              />
            </div>
          </div>
          {message && <p className={`text-sm ${message.includes('success') ? 'text-emerald-400' : 'text-red-400'}`}>{message}</p>}
          <button type="submit" disabled={saving} className="rounded-lg bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 disabled:opacity-50">
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
