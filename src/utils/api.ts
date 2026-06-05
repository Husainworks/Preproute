const BASE_URL = '/api';

const getHeaders = (requireAuth = true) => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  
  if (requireAuth) {
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  return headers;
};

export const api = {
  get: async (endpoint: string, requireAuth = true) => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: getHeaders(requireAuth),
    });
    
    if (!response.ok) {
      throw new Error(`API GET request failed: ${response.statusText}`);
    }
    return response.json();
  },

  post: async (endpoint: string, data: any, requireAuth = true) => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: getHeaders(requireAuth),
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      const errResponse = await response.json().catch(() => ({}));
      const details = errResponse.details || errResponse.error || errResponse.errors ? JSON.stringify(errResponse.details || errResponse.error || errResponse.errors) : '';
      throw new Error(`${errResponse.message || 'API POST request failed'} ${details}`);
    }
    return response.json();
  },

  put: async (endpoint: string, data: any, requireAuth = true) => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: getHeaders(requireAuth),
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      const errResponse = await response.json().catch(() => ({}));
      throw new Error(errResponse.message || `API PUT request failed: ${response.statusText}`);
    }
    return response.json();
  },
};
