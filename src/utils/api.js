const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
const AUTH_TOKEN_KEY = 'trendora-auth-token';
let authToken = null;

try {
  authToken = window.localStorage.getItem(AUTH_TOKEN_KEY);
} catch {
  // The API remains usable without local storage in restricted browser contexts.
}

export function setAuthToken(token) {
  authToken = token || null;
  try {
    if (authToken) window.localStorage.setItem(AUTH_TOKEN_KEY, authToken);
    else window.localStorage.removeItem(AUTH_TOKEN_KEY);
  } catch {
    // Keep the token in memory for the current page session.
  }
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error('Could not reach the Trendora API. Start the API server and check its MongoDB connection.');
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || 'The request could not be completed.');
  return result;
}

export async function createOrder(order) {
  return request('/orders', { method: 'POST', body: JSON.stringify(order) });
}

export async function getProducts(filters = {}) {
  const params = new URLSearchParams(filters);
  const query = params.size ? `?${params}` : '';
  return request(`/products${query}`);
}

export async function getApiHealth() {
  return request('/health');
}

export async function createAccount(details) {
  return request('/auth/signup', { method: 'POST', body: JSON.stringify(details) });
}

export async function signIn(details) {
  return request('/auth/login', { method: 'POST', body: JSON.stringify(details) });
}

export async function getCurrentUser() {
  return request('/auth/me');
}

export async function saveAccountState(state) {
  return request('/auth/me/state', { method: 'PATCH', body: JSON.stringify(state) });
}

export async function getMyOrders() {
  return request('/orders/mine');
}
