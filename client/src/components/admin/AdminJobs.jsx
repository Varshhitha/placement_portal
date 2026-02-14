import { useState, useEffect } from 'react';
import { api } from '../../api/client';

export default function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    companyName: '', title: '', description: '', location: '', package: '', deadline: '',
    eligibility: { minCgpa: 7, branches: ['Computer Science', 'IT', 'ECE'] },
  });
  const [saving, setSaving] = useState(false);

  const load = () => {
    api.jobs.list().then(setJobs).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.jobs.create(form);
      setShowForm(false);
      setForm({ companyName: '', title: '', description: '', location: '', package: '', deadline: '', eligibility: { minCgpa: 7, branches: ['Computer Science', 'IT', 'ECE'] } });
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
        <h2 className="text-2xl font-bold text-white">Manage Jobs</h2>
        <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-primary-500 hover:bg-primary-600 text-white px-4 py-2">
          {showForm ? 'Cancel' : 'Post new job'}
        </button>
      </div>
      {showForm && (
        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 mb-6">
          <h3 className="font-semibold text-white mb-4">New Job</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required placeholder="Company name" value={form.companyName} onChange={e => setForm(f => ({ ...f, companyName: e.target.value }))} className="rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" />
            <input required placeholder="Job title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" />
            <textarea required placeholder="Description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="md:col-span-2 rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" rows={2} />
            <input placeholder="Location" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} className="rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" />
            <input placeholder="Package (e.g. 12 LPA)" value={form.package} onChange={e => setForm(f => ({ ...f, package: e.target.value }))} className="rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" />
            <input required type="date" placeholder="Deadline" value={form.deadline} onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} className="rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white" />
            <button type="submit" disabled={saving} className="rounded-lg bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 disabled:opacity-50">{saving ? 'Posting...' : 'Post job'}</button>
          </form>
        </div>
      )}
      {loading ? <p className="text-slate-400">Loading...</p> : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job.id} className="rounded-xl border border-slate-700 bg-slate-800/50 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-white">{job.title}</h3>
                <p className="text-primary-400 text-sm">{job.companyName}</p>
                <p className="text-slate-500 text-xs">Deadline: {job.deadline}</p>
              </div>
              <span className="text-slate-400 text-sm">{job.package}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
