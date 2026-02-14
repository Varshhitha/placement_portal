import { useState, useEffect } from 'react';
import { api } from '../../api/client';

const statusOptions = ['applied', 'shortlisted', 'rejected', 'selected'];

export default function AdminApplications() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.applications.list().then(setList).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.applications.updateStatus(id, status);
      setList(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">Applications</h2>
      {loading ? <p className="text-slate-400">Loading...</p> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400 text-left">
                <th className="pb-3 pr-4">Student (Email)</th>
                <th className="pb-3 pr-4">Job</th>
                <th className="pb-3 pr-4">Company</th>
                <th className="pb-3 pr-4">Applied</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {list.map((app) => (
                <tr key={app.id} className="border-b border-slate-700/50">
                  <td className="py-3 pr-4 text-white">{app.userName || app.userId} {app.userEmail && <span className="text-slate-400">({app.userEmail})</span>}</td>
                  <td className="py-3 pr-4 text-white">{app.job?.title}</td>
                  <td className="py-3 pr-4 text-slate-400">{app.job?.companyName}</td>
                  <td className="py-3 pr-4 text-slate-400">{new Date(app.appliedAt).toLocaleDateString()}</td>
                  <td className="py-3">
                    <select
                      value={app.status}
                      onChange={(e) => updateStatus(app.id, e.target.value)}
                      className="rounded border border-slate-600 bg-slate-700 text-white text-xs py-1 px-2"
                    >
                      {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
