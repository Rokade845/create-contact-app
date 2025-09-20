import axios from 'axios';

const api = axios.create({
  baseURL: '/api', 
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

api.interceptors.request.use(
  (config) => {
    console.log('Making API request:', config.method?.toUpperCase(), config.url, config.data);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log('API response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('Response error:', error.response?.status, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const getContacts = (page = 1) => {
  return api.get(`/contacts?page=${page}`);
};

export const createContact = (contactData) => {
  return api.post('/contacts', contactData);
};

export const deleteContact = (contactId) => {
  return api.delete(`/contacts/${contactId}`);
};

export const checkHealth = () => {
  return api.get('/health');
};

export default api;