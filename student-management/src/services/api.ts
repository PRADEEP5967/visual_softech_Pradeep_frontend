// API service for communicating with the backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5257';

export const api = {
  // Auth endpoints
  auth: {
    register: `${API_BASE_URL}/api/Auth/register`,
    login: `${API_BASE_URL}/api/Auth/login`,
  },
  
  // Students endpoints
  students: {
    getAll: `${API_BASE_URL}/api/Students`,
    create: `${API_BASE_URL}/api/Students`,
    getById: (id: number) => `${API_BASE_URL}/api/Students/${id}`,
    update: (id: number) => `${API_BASE_URL}/api/Students/${id}`,
    delete: (id: number) => `${API_BASE_URL}/api/Students/${id}`,
    uploadPhoto: (id: number) => `${API_BASE_URL}/api/Students/${id}/photos`,
    deletePhoto: (id: number, photoId: number) => `${API_BASE_URL}/api/Students/${id}/photos/${photoId}`,
  }
};