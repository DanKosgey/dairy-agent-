import axios from 'axios';
import { Task } from '@/types/task';

const API_URL = 'http://localhost:5000/api';

// Add auth headers to all requests
axios.interceptors.request.use((config) => {
  // TODO: Get these from your auth system
  config.headers['X-User-Id'] = 'current-user-id';
  config.headers['X-User-Role'] = 'admin'; // or 'staff'
  return config;
});

export const TasksAPI = {
  // Get tasks with optional status filter
  getTasks: async (status?: string) => {
    const params = status ? { status } : {};
    const response = await axios.get(`${API_URL}/tasks`, { params });
    return response.data;
  },

  // Create a new task
  createTask: async (taskData: Partial<Task>) => {
    const response = await axios.post(`${API_URL}/tasks`, taskData);
    return response.data;
  },

  // Update a task
  updateTask: async (taskId: string, updates: Partial<Task>) => {
    const response = await axios.put(`${API_URL}/tasks/${taskId}`, updates);
    return response.data;
  },

  // Add a comment to a task
  addComment: async (taskId: string, content: string) => {
    const response = await axios.post(`${API_URL}/tasks/${taskId}/comments`, { content });
    return response.data;
  }
};
