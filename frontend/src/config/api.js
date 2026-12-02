/**
 * API Configuration
 *
 * Single place to configure the base URL for the Spring Boot backend.
 * Currently points to localhost:8080 (Phase 10 target).
 *
 * All service files import this axios instance. To switch from mock data
 * to real API calls, simply uncomment the axios.get() calls in each
 * service file — no changes needed here.
 *
 * Set VITE_API_URL in .env.local to override the base URL.
 */
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for future auth headers
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor for consistent error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export default api;
export { BASE_URL };
