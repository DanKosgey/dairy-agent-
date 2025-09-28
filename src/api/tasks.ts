import { apiClient } from './client';
import { Task } from '@/types/task';

export const TasksAPI = {
  // Get tasks with optional status filter
  getTasks: async (status?: string) => {
    const params = status ? { status } : {};
    const response = await apiClient.get(`/tasks`, { params });
    return response.data;
  },

  // Create a new task
  createTask: async (taskData: Partial<Task>) => {
    const response = await apiClient.post(`/tasks`, taskData);
    return response.data;
  },

  // Update a task
  updateTask: async (taskId: string, updates: Partial<Task>) => {
    const response = await apiClient.put(`/tasks/${taskId}`, updates);
    return response.data;
  },

  // Add a comment to a task
  addComment: async (taskId: string, content: string) => {
    const response = await apiClient.post(`/tasks/${taskId}/comments`, { content });
    return response.data;
  }
};
