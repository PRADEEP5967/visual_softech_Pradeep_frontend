import { LoginDto, RegisterDto } from '../models/User';
import { api } from './api';

export interface LoginResponse {
  token: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    username: string;
  };
}

class AuthService {
  async login(credentials: LoginDto): Promise<LoginResponse> {
    const response = await fetch(api.auth.login, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    const data = await response.json();
    
    // Store the JWT token and username in localStorage
    if (typeof window !== 'undefined' && data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', credentials.username);
    }
    
    return data;
  }

  async register(userData: RegisterDto): Promise<{ message: string }> {
    const response = await fetch(api.auth.register, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error('Registration failed');
    }

    return response.json();
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('username');
    }
    window.location.href = '/auth/login';
  }

  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  getUsername(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('username');
    }
    return null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

const authService = new AuthService();
export default authService;