import axios from 'axios';
import authService from './authService';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5257';
const API_URL = `${API_BASE_URL}/api/Students`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_URL,
});

// Add a request interceptor to include auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = authService.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      authService.logout();
    }
    return Promise.reject(error);
  }
);

export const studentApi = {
  // Get all students
  getStudents: async () => {
    const response = await apiClient.get('');
    return response.data;
  },

  // Get student by ID
  getStudentById: async (id: number) => {
    const response = await apiClient.get(`/${id}`);
    return response.data;
  },

  // Create new student
  createStudent: async (formData: FormData) => {
    const response = await apiClient.post('', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update student
  updateStudent: async (id: number, formData: FormData) => {
    const response = await apiClient.put(`/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Delete student
  deleteStudent: async (id: number) => {
    const response = await apiClient.delete(`/${id}`);
    // DELETE requests typically return 204 No Content, so we don't need to return data
    return response;
  },

  // Upload student photo
  uploadStudentPhoto: async (id: number, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await apiClient.post(`/${id}/photos`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Delete student photo
  deleteStudentPhoto: async (id: number, photoId: number) => {
    const response = await apiClient.delete(`/${id}/photos/${photoId}`);
    return response.data;
  },
};