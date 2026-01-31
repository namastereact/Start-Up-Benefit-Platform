import Cookies from 'js-cookie';
import api from './api';

export interface User {
  id: string;
  name: string;
  email: string;
  userType: 'founder' | 'early-stage' | 'indie-hacker';
  company?: string;
  claimedDeals?: any[];
}

export interface AuthResponse {
  token: string;
  user: User;
}

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post('/auth/login', { email, password });
    const { token, user } = response.data;
    
    Cookies.set('token', token, { expires: 7 });
    return { token, user };
  },

  async register(userData: {
    name: string;
    email: string;
    password: string;
    userType: string;
    company?: string;
  }): Promise<AuthResponse> {
    const response = await api.post('/auth/register', userData);
    const { token, user } = response.data;
    
    Cookies.set('token', token, { expires: 7 });
    return { token, user };
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get('/auth/me');
    return response.data;
  },

  logout() {
    Cookies.remove('token');
    window.location.href = '/';
  },

  isAuthenticated(): boolean {
    return !!Cookies.get('token');
  }
};