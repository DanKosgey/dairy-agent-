/**
 * Production API Service for DairyChain Pro
 * Replaces all dummy data with real backend API calls
 */

import { Farmer, Cow, Collection, Payment, Staff, DashboardStats } from '@/types';

// Get backend URL from environment
const API_BASE = import.meta.env.REACT_APP_BACKEND_URL || "http://localhost:8001";

/**
 * Generic request helper with proper error handling
 */
async function request<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('authToken');
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(opts.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...opts,
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API ${response.status}: ${errorText}`);
  }

  return response.json();
}

/**
 * Authentication API
 */
export const AuthAPI = {
  login: (username: string, password: string) =>
    request<{ access_token: string; user: any }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
    
  register: (userData: any) =>
    request<any>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
    
  getMe: () => request<any>('/api/auth/me'),
  
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  }
};

/**
 * Farmers API
 */
export const FarmersAPI = {
  list: (limit = 100, offset = 0) =>
    request<Farmer[]>(`/api/farmers?limit=${limit}&offset=${offset}`),
    
  get: (id: string) =>
    request<Farmer>(`/api/farmers/${id}`),
    
  create: (farmerData: Partial<Farmer>) =>
    request<Farmer>('/api/farmers', {
      method: 'POST',
      body: JSON.stringify(farmerData),
    }),
    
  updateKYC: (id: string, status: string, reason?: string) =>
    request<{ message: string }>(`/api/farmers/${id}/kyc`, {
      method: 'PATCH',
      body: JSON.stringify({ status, reason }),
    }),
    
  uploadKYCDocument: async (farmerId: string, file: File, docType: string) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('doc_type', docType);
    
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE}/api/farmers/${farmerId}/kyc-upload`, {
      method: 'POST',
      headers: {
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      body: formData,
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Upload failed: ${errorText}`);
    }
    
    return response.json();
  }
};

/**
 * Collections API
 */
export const CollectionsAPI = {
  list: (limit = 100, offset = 0, farmerId?: string) => {
    let url = `/api/collections?limit=${limit}&offset=${offset}`;
    if (farmerId) url += `&farmer_id=${farmerId}`;
    return request<Collection[]>(url);
  },
  
  create: (collectionData: Partial<Collection>) =>
    request<Collection>('/api/collections', {
      method: 'POST',
      body: JSON.stringify(collectionData),
    }),
    
  uploadPhoto: async (collectionId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE}/api/collections/${collectionId}/photo`, {
      method: 'POST',
      headers: {
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      body: formData,
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Photo upload failed: ${errorText}`);
    }
    
    return response.json();
  }
};

/**
 * Cows API
 */
export const CowsAPI = {
  list: (farmerId?: string) => {
    let url = '/api/cows';
    if (farmerId) url += `?farmer_id=${farmerId}`;
    return request<Cow[]>(url);
  },
  
  create: (cowData: Partial<Cow>) =>
    request<Cow>('/api/cows', {
      method: 'POST',
      body: JSON.stringify(cowData),
    }),
};

/**
 * Staff API
 */
export const StaffAPI = {
  list: () => request<Staff[]>('/api/staff'),
  
  create: (staffData: Partial<Staff>) =>
    request<Staff>('/api/staff', {
      method: 'POST',
      body: JSON.stringify(staffData),
    }),
};

/**
 * Analytics API
 */
export const AnalyticsAPI = {
  getDashboardStats: () =>
    request<DashboardStats>('/api/analytics/dashboard'),
};

/**
 * AI Chat API
 */
export const ChatAPI = {
  sendMessage: (message: string, context?: string, sessionId?: string) =>
    request<{ response: string; model: string; timestamp: string; session_id?: string }>('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ message, context, session_id: sessionId }),
    }),
};

/**
 * File Upload API
 */
export const FileAPI = {
  uploadImage: async (file: File, folder = 'images') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);
    
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE}/api/upload/image`, {
      method: 'POST',
      headers: {
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      body: formData,
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Image upload failed: ${errorText}`);
    }
    
    return response.json();
  },
  
  uploadDocument: async (file: File, folder = 'documents') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);
    
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${API_BASE}/api/upload/document`, {
      method: 'POST',
      headers: {
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      body: formData,
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Document upload failed: ${errorText}`);
    }
    
    return response.json();
  }
};

/**
 * Health Check API
 */
export const HealthAPI = {
  check: () => request<{
    api: string;
    database: any;
    ai_service: any;
    timestamp: string;
  }>('/api/health'),
};

// Export all APIs as default
export default {
  Auth: AuthAPI,
  Farmers: FarmersAPI,
  Collections: CollectionsAPI,
  Cows: CowsAPI,
  Staff: StaffAPI,
  Analytics: AnalyticsAPI,
  Chat: ChatAPI,
  File: FileAPI,
  Health: HealthAPI,
};