import { useState } from 'react';
import { api } from '../api/client';

export default function JobCard({ job, application, onApply }) {
  const [applying, setApplying] = useState(false);
  const applied = !!application;
  const deadline = new Date(job.deadline);
  const isPast = deadline < new Date();

  const handleApply = async () => {
    if (applied) return;
    setApplying(true);
    try {
      await api.applications.apply(job.id);
      onApply?.();
    } catch (e) {
      alert(e.message);
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5 card-hover">
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-white">{job.title}</h3>
          <p className="text-primary-400 text-sm mt-0.5">{job.companyName}</p>
        </div>
        <span className="text-sm font-medium text-slate-300 whitespace-nowrap">{job.package}</span>
      </div>
      <p className="text-slate-400 text-sm mt-2 line-clamp-2">{job.description}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        <span className="text-xs px-2 py-1 rounded bg-slate-700 text-slate-300">📍 {job.location}</span>
        <span className={`text-xs px-2 py-1 rounded ${isPast ? 'bg-red-500/20 text-red-300' : 'bg-slate-700 text-slate-300'}`}>
          Due {job.deadline}
        </span>
      </div>
      {application && (
        <div className="mt-3 pt-3 border-t border-slate-700">
          <span className={`text-xs px-2 py-1 rounded badge-${application.status}`}>
            {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
          </span>
        </div>
      )}
      {onApply && !applied && !isPast && (
        <button
          onClick={handleApply}
          disabled={applying}
          className="mt-4 w-full rounded-lg bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium py-2 disabled:opacity-50"
        >
          {applying ? 'Applying...' : 'Apply'}
        </button>
      )}
    </div>
  );
}
