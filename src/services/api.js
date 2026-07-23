const API_BASE = 'http://localhost:3001';

async function request(endpoint, options = {}) {
  const config = {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, config);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn(`[API] Falha em ${endpoint}:`, error.message);
    return null;
  }
}

// ── Trips ──────────────────────────────────────────────
export const tripsAPI = {
  getAll: () => request('/trips'),
  getById: (id) => request(`/trips/${id}`),
  create: (data) => request('/trips', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/trips/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (id) => request(`/trips/${id}`, { method: 'DELETE' }),
};

// ── Expenses ───────────────────────────────────────────
export const expensesAPI = {
  getAll: () => request('/expenses'),
  create: (data) => request('/expenses', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/expenses/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (id) => request(`/expenses/${id}`, { method: 'DELETE' }),
};

// ── Documents ──────────────────────────────────────────
export const documentsAPI = {
  getAll: () => request('/documents'),
  create: (data) => request('/documents', { method: 'POST', body: JSON.stringify(data) }),
  delete: (id) => request(`/documents/${id}`, { method: 'DELETE' }),
};

// ── Hotels ─────────────────────────────────────────────
export const hotelsAPI = {
  getAll: () => request('/hotels'),
  create: (data) => request('/hotels', { method: 'POST', body: JSON.stringify(data) }),
  delete: (id) => request(`/hotels/${id}`, { method: 'DELETE' }),
};

// ── Transportation ─────────────────────────────────────
export const transportationAPI = {
  getAll: () => request('/transportation'),
  create: (data) => request('/transportation', { method: 'POST', body: JSON.stringify(data) }),
  delete: (id) => request(`/transportation/${id}`, { method: 'DELETE' }),
};

// ── Itinerary ──────────────────────────────────────────
export const itineraryAPI = {
  getAll: () => request('/itinerary'),
  getById: (id) => request(`/itinerary/${id}`),
  update: (id, data) => request(`/itinerary/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
};

// ── Profile ────────────────────────────────────────────
export const profileAPI = {
  get: () => request('/profile'),
  update: (data) => request('/profile', { method: 'PATCH', body: JSON.stringify(data) }),
};

// ── Notifications ──────────────────────────────────────
export const notificationsAPI = {
  getAll: () => request('/notifications'),
  update: (id, data) => request(`/notifications/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (id) => request(`/notifications/${id}`, { method: 'DELETE' }),
};
