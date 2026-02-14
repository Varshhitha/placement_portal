import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/client';

export default function Resume() {
  const { user, refreshUser } = useAuth();
  const [resumeUrl, setResumeUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const fileRef = useRef(null);

  useEffect(() => {
    api.resume.get().then(r => setResumeUrl(r.resumeUrl)).catch(() => setResumeUrl(null));
  }, []);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessage('');
    setUploading(true);
    try {
      const { resumeUrl: url } = await api.resume.upload(file);
      setResumeUrl(url);
      await refreshUser();
      setMessage('Resume uploaded successfully.');
    } catch (err) {
      setMessage(err.message || 'Upload failed. Use PDF or DOC.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const fullUrl = resumeUrl ? (resumeUrl.startsWith('http') ? resumeUrl : `${window.location.origin.replace(':3000', ':5000')}${resumeUrl}`) : null;

  return (
    <div className="max-w-2xl animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">Resume</h2>
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
        <p className="text-slate-400 mb-4">Upload your resume (PDF or DOC). Max 5MB.</p>
        <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={handleFile} className="hidden" />
        <button
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="rounded-lg bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 disabled:opacity-50"
        >
          {uploading ? 'Uploading...' : resumeUrl ? 'Update resume' : 'Upload resume'}
        </button>
        {message && <p className={`mt-3 text-sm ${message.includes('success') ? 'text-emerald-400' : 'text-red-400'}`}>{message}</p>}
        {resumeUrl && (
          <div className="mt-6 pt-6 border-t border-slate-700">
            <p className="text-slate-400 text-sm mb-2">Current resume</p>
            <a href={fullUrl} target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:underline">
              View / Download
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
