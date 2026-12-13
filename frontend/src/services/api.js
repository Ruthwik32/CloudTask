import axios from 'axios';

/**
 * API Service Layer for CloudTask Backend
 *
 * Uses Axios with the VITE_API_URL environment variable.
 * Every backend response follows { success, data } on success
 * and { success: false, message } on error.
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor – optional logging/token setup
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error),
);

// Response interceptor – normalize error shape
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      // Network or other non-HTTP error
      return Promise.reject({
        success: false,
        message: error.message || 'Network error — is the backend running?',
      });
    }
    return Promise.reject({
      success: false,
      message: error.response.data?.message || error.response.statusText,
      status: error.response.status,
    });
  },
);

/**
 * Fetch all tasks
 * Supports optional status filter query param
 */
export const getTasks = async (params = {}) => {
  const { data } = await api.get('/tasks', { params });
  return data;
};

/**
 * Fetch a single task by ID
 */
export const getTaskById = async (id) => {
  const { data } = await api.get(`/tasks/${id}`);
  return data;
};

/**
 * Create a new task
 */
export const createTask = async (taskData) => {
  const { data } = await api.post('/tasks', taskData);
  return data;
};

/**
 * Update an existing task by ID
 */
export const updateTask = async (id, taskData) => {
  const { data } = await api.put(`/tasks/${id}`, taskData);
  return data;
};

/**
 * Delete a task by ID
 */
export const deleteTask = async (id) => {
  const { data } = await api.delete(`/tasks/${id}`);
  return data;
};
