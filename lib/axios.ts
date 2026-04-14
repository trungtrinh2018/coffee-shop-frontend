import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
  AxiosResponse,
} from "axios";

const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";
const AUTH_USER_KEY = "auth_user";

// Create an Axios instance with base configuration
export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api", // default fallback
  headers: {
    "Content-Type": "application/json",
  },
  // You can set a timeout if needed:
  // timeout: 10000,
});

// Request Interceptor: Attach JWT token if it exists in localStorage or cookies
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Note: Since this will run in the browser, checking localStorage is fine here.
    // If you need to handle SSR (Server Side Rendering), you should extract tokens from cookies instead.
    if (typeof window !== "undefined") {
      const token = localStorage.getItem(ACCESS_TOKEN_KEY);
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

// Response Interceptor: Handle global errors (like 401 Unauthorized)
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Handle unauthorized errors globally, e.g., redirect to login or clear token
      if (typeof window !== "undefined") {
        localStorage.removeItem(ACCESS_TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
        localStorage.removeItem(AUTH_USER_KEY);
        // window.location.href = '/login'; // Optional: auto redirect to login
      }
    }
    return Promise.reject(error);
  },
);

export default apiClient;
