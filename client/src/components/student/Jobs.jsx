import { useState, useEffect } from 'react';
import { api } from '../../api/client';
import JobCard from '../JobCard';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    Promise.all([
      api.jobs.list({ search: search || undefined, location: location || undefined }),
      api.applications.list(),
    ]).then(([jobList, apps]) => {
      setJobs(jobList);
      setApplications(apps);
    }).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);
  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [search, location]);

  const appliedMap = new Map(applications.map(a => [a.jobId, a]));

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">Job Openings</h2>
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-white placeholder-slate-500 w-64"
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-white placeholder-slate-500 w-40"
        />
      </div>
      {loading ? (
        <p className="text-slate-400">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              application={appliedMap.get(job.id)}
              onApply={load}
            />
          ))}
        </div>
      )}
      {!loading && jobs.length === 0 && <p className="text-slate-400">No jobs match your filters.</p>}
    </div>
  );
}
