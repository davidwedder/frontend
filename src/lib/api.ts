// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const api = {
  baseURL: API_BASE_URL,

  // Helper function to build full URLs
  url: (endpoint: string) => `${API_BASE_URL}${endpoint}`,

  // Common fetch options
  getOptions: (options: RequestInit = {}) => ({
    credentials: 'include' as const,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  }),
};

// Export common endpoints
export const endpoints = {
  health: '/health',
  cars: '/cars',
  settings: '/settings',
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
  },
};