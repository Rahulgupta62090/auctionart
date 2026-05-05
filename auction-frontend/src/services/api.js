import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Auth endpoints
export const authApi = {
  signup: (userData) => api.post('/users/signup', userData),
  signin: (credentials) => api.post('/users/signin', credentials),
  updateProfile: (userId, profileData) => api.put(`/users/profile/${userId}`, profileData),
};

// Auction endpoints
export const auctionApi = {
  getAllAuctions: () => api.get('/auctions'),
  getAuctionById: (id) => api.get(`/auctions/${id}`),
  placeBid: (auctionId, bidData) => api.post(`/auctions/${auctionId}/bids`, bidData),
  createAuction: (auctionData) => api.post('/auctions', auctionData),
};

export default api;
