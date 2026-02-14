const BASE = '/api';

function getToken() {
  return localStorage.getItem('token');
}

async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };
  const res = await fetch(`${BASE}${endpoint}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || res.statusText);
  return data;
}

export const api = {
  auth: {
    login: (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
    register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  },
  users: {
    me: () => request('/users/me'),
    updateMe: (body) => request('/users/me', { method: 'PUT', body: JSON.stringify(body) }),
    list: () => request('/users/list'),
  },
  jobs: {
    list: (params) => {
      const q = new URLSearchParams(params).toString();
      return request(`/jobs${q ? `?${q}` : ''}`);
    },
    get: (id) => request(`/jobs/${id}`),
    create: (body) => request('/jobs', { method: 'POST', body: JSON.stringify(body) }),
    update: (id, body) => request(`/jobs/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
    close: (id) => request(`/jobs/${id}`, { method: 'DELETE' }),
  },
  applications: {
    list: () => request('/applications'),
    apply: (jobId) => request('/applications', { method: 'POST', body: JSON.stringify({ jobId }) }),
    updateStatus: (id, status) => request(`/applications/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  },
  notifications: {
    list: () => request('/notifications'),
    markRead: (id) => request(`/notifications/${id}/read`, { method: 'PATCH' }),
    create: (body) => request('/notifications', { method: 'POST', body: JSON.stringify(body) }),
  },
  events: {
    list: () => request('/events'),
    create: (body) => request('/events', { method: 'POST', body: JSON.stringify(body) }),
  },
  resume: {
    get: () => request('/resume/me'),
    upload: (file) => {
      const form = new FormData();
      form.append('resume', file);
      return fetch(`${BASE}/resume/upload`, {
        method: 'POST',
        headers: getToken() ? { Authorization: `Bearer ${getToken()}` } : {},
        body: form,
      }).then(r => r.json()).then(d => { if (d.error) throw new Error(d.error); return d; });
    },
  },
};
