import axios from 'axios';

// 1. Create the instance
const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

// 2. Request Interceptor: Automatically attach the JWT token
axiosInstance.interceptors.request.use(
  (config) => {
    // Only run on the client side (where localStorage is available)
    if (typeof window !== 'undefined') {
      // Assuming you store your token in localStorage under 'token'
      // If you use Zustand persist, adjust this to match your store
      const token = localStorage.getItem('token');
      
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 3. Response Interceptor: Handle common errors globally
axiosInstance.interceptors.response.use(
  (response) => {
    // Any status code that lies within the range of 2xx causes this function to trigger
    return response;
  },
  (error) => {
    // Any status codes that falls outside the range of 2xx causes this function to trigger
    if (error.response) {
      const { status } = error.response;

      // Handle Unauthorized (Token expired or invalid)
      if (status === 401) {
        if (typeof window !== 'undefined') {
          // Clear local storage and redirect to login
          localStorage.removeItem('token');
          // You can also trigger your Zustand clearUser() here if you import it
          
          // Prevent redirect loop if already on login page
          if (window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
        }
      }

      // Handle Forbidden (User doesn't have permission)
      if (status === 403) {
        console.error('Forbidden: You do not have permission to access this resource.');
      }

      // Handle Server Errors (500+)
      if (status >= 500) {
        console.error('Server Error: Something went wrong on the backend.');
      }
    } else if (error.request) {
      // The request was made but no response was received (Network Error)
      console.error('Network Error: No response received from server.');
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;