const API_BASE = '/api';

async function apiRequest(method: string, endpoint: string, body?: any) {
  const options: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (body && method !== 'GET') {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE}${endpoint}`, options);

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Server xatosi' }));
    throw new Error(error.error || `HTTP xato: ${response.status}`);
  }

  return response.json();
}

export const api = {
  // Auth
  login: (role: string) => apiRequest('POST', '/auth/login', { role }),
  logout: () => apiRequest('POST', '/auth/logout'),

  // Doctors
  getDoctors: () => apiRequest('GET', '/doctors'),
  getDoctor: (id: string) => apiRequest('GET', `/doctors/${id}`),
  createDoctor: (data: any) => apiRequest('POST', '/doctors', data),
  updateDoctor: (id: string, data: any) => apiRequest('PUT', `/doctors/${id}`, data),
  deleteDoctor: (id: string, actorName?: string, actorRole?: string) =>
    apiRequest('DELETE', `/doctors/${id}?actorName=${encodeURIComponent(actorName || '')}&actorRole=${encodeURIComponent(actorRole || '')}`),

  // Patients
  getPatients: (search?: string) => apiRequest('GET', `/patients${search ? `?search=${encodeURIComponent(search)}` : ''}`),
  getPatient: (id: string) => apiRequest('GET', `/patients/${id}`),
  createPatient: (data: any) => apiRequest('POST', '/patients', data),
  updatePatient: (id: string, data: any) => apiRequest('PUT', `/patients/${id}`, data),
  deletePatient: (id: string, actorName?: string, actorRole?: string) =>
    apiRequest('DELETE', `/patients/${id}?actorName=${encodeURIComponent(actorName || '')}&actorRole=${encodeURIComponent(actorRole || '')}`),

  // Diagnoses
  getDiagnoses: () => apiRequest('GET', '/diagnoses'),
  createDiagnosis: (data: any) => apiRequest('POST', '/diagnoses', data),
  updateDiagnosis: (id: string, data: any) => apiRequest('PUT', `/diagnoses/${id}`, data),
  deleteDiagnosis: (id: string, actorName?: string, actorRole?: string) =>
    apiRequest('DELETE', `/diagnoses/${id}?actorName=${encodeURIComponent(actorName || '')}&actorRole=${encodeURIComponent(actorRole || '')}`),

  // Referrals
  getReferrals: () => apiRequest('GET', '/referrals'),
  createReferral: (data: any) => apiRequest('POST', '/referrals', data),
  updateReferral: (id: string, data: any) => apiRequest('PUT', `/referrals/${id}`, data),
  deleteReferral: (id: string, actorName?: string, actorRole?: string) =>
    apiRequest('DELETE', `/referrals/${id}?actorName=${encodeURIComponent(actorName || '')}&actorRole=${encodeURIComponent(actorRole || '')}`),

  // Audit
  getAuditLog: () => apiRequest('GET', '/audit'),
  addAuditEntry: (data: any) => apiRequest('POST', '/audit', data),

  // Dashboard
  getDashboardStats: () => apiRequest('GET', '/dashboard/stats'),
};
