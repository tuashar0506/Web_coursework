import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
  changePassword: (passwordData) => api.put('/auth/change-password', passwordData),
};

// Appointments API
export const appointmentsAPI = {
  getMyAppointments: () => api.get('/appointments/my-appointments'),
  bookAppointment: (appointmentData) => api.post('/appointments/book', appointmentData),
  cancelAppointment: (appointmentId) => api.put(`/appointments/cancel/${appointmentId}`),
  getDoctors: (params) => api.get('/appointments/doctors', { params }),
  getHospitals: (params) => api.get('/appointments/hospitals', { params }),
};

// Emergency API
export const emergencyAPI = {
  requestEmergency: (emergencyData) => api.post('/emergency/request', emergencyData),
  getMyRequests: () => api.get('/emergency/my-requests'),
  getRequest: (requestId) => api.get(`/emergency/request/${requestId}`),
  getAllRequests: () => api.get('/emergency/all-requests'),
  updateRequestStatus: (requestId, status) => api.put(`/emergency/request/${requestId}/status`, { status }),
};

// Medicines API
export const medicinesAPI = {
  getAllMedicines: () => api.get('/medicines'),
  searchMedicines: (query) => api.get('/medicines/search', { params: { query } }),
  getMedicine: (medicineId) => api.get(`/medicines/${medicineId}`),
  getMedicineAvailability: (medicineId) => api.get(`/medicines/${medicineId}/availability`),
  getAllPharmacies: () => api.get('/medicines/pharmacies'),
  searchPharmacies: (location) => api.get('/medicines/pharmacies/search', { params: { location } }),
  get24HourPharmacies: () => api.get('/medicines/pharmacies/24-hour'),
  getPharmacy: (pharmacyId) => api.get(`/medicines/pharmacies/${pharmacyId}`),
  getPharmacyInventory: (pharmacyId) => api.get(`/medicines/pharmacies/${pharmacyId}/inventory`),
};

// Chat API
export const chatAPI = {
  sendMessage: (messageData) => api.post('/chat/send', messageData),
  getConversations: () => api.get('/chat/conversations'),
  getConversation: (userId) => api.get(`/chat/conversation/${userId}`),
  markAsRead: (senderId) => api.put(`/chat/read/${senderId}`),
  getUnreadCount: () => api.get('/chat/unread-count'),
  getAvailableDoctors: () => api.get('/chat/doctors'),
  getAllUsers: () => api.get('/chat/users'),
};

// Admin API
export const adminAPI = {
  getAllUsers: () => api.get('/admin/users'),
  updateUserApproval: (userId, isApproved) => api.put(`/admin/users/${userId}/approval`, { is_approved: isApproved }),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
  updateDoctorApproval: (doctorId, isApproved) => api.put(`/admin/doctors/${doctorId}/approval`, { is_approved: isApproved }),
  getAllAppointments: () => api.get('/admin/appointments'),
  getSystemStats: () => api.get('/admin/stats'),
  getSystemLogs: (params) => api.get('/admin/logs', { params }),
};

// Reviews API
export const reviewsAPI = {
  submitReview: (reviewData) => api.post('/reviews/submit', reviewData),
  getDoctorReviews: (doctorId) => api.get(`/reviews/doctors/${doctorId}`),
  getHospitalReviews: (hospitalId) => api.get(`/reviews/hospitals/${hospitalId}`),
  getMyReviews: () => api.get('/reviews/my-reviews'),
  updateReview: (reviewId, reviewData) => api.put(`/reviews/${reviewId}`, reviewData),
  deleteReview: (reviewId) => api.delete(`/reviews/${reviewId}`),
  getTopRatedDoctors: () => api.get('/reviews/top-doctors'),
  getTopRatedHospitals: () => api.get('/reviews/top-hospitals'),
};

export default api; 