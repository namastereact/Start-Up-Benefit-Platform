import api from './api';

export interface Deal {
  _id: string;
  title: string;
  description: string;
  company: string;
  category: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  validUntil: string;
  eligibilityConditions: string[];
  claimInstructions: string;
  partnerInfo: {
    website?: string;
    contactEmail?: string;
    logo?: string;
  };
  isActive: boolean;
  totalClaims: number;
  maxClaims?: number;
  createdAt: string;
  updatedAt: string;
}

export interface DealsResponse {
  deals: Deal[];
  totalPages: number;
  currentPage: number;
  total: number;
}

export const dealsService = {
  async getDeals(params?: {
    category?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<DealsResponse> {
    const response = await api.get('/deals', { params });
    return response.data;
  },

  async getDeal(id: string): Promise<Deal> {
    const response = await api.get(`/deals/${id}`);
    return response.data;
  },

  async claimDeal(id: string): Promise<{ message: string; deal: Deal }> {
    const response = await api.post(`/deals/${id}/claim`);
    return response.data;
  },

  async getUserClaimedDeals(): Promise<any[]> {
    const response = await api.get('/users/claimed-deals');
    return response.data;
  }
};