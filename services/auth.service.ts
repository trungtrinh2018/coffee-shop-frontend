import { apiClient } from "@/lib/axios";
import { ApiResponse } from "@/types/api";

const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";

export interface BackendAuthUser {
  UserID: string;
  Username: string;
  Role: "Manager" | "Staff";
  Avatar?: string | null;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    UserID: string;
    Username: string;
    Role: "Manager" | "Staff";
    Avatar?: string | null;
  };
}

interface LoginCredentials {
  username: string;
  password: string;
}

const getWindowStorage = () => {
  if (typeof window === "undefined") {
    return null;
  }
  return window.localStorage;
};

const clearStoredTokens = () => {
  const storage = getWindowStorage();
  if (!storage) {
    return;
  }

  storage.removeItem(ACCESS_TOKEN_KEY);
  storage.removeItem(REFRESH_TOKEN_KEY);
};

export const AuthService = {
  login: async (credentials: LoginCredentials) => {
    const response = await apiClient.post<ApiResponse<LoginResponse>>(
      "/auth/login",
      credentials,
    );

    const authData = response.data?.data;
    const storage = getWindowStorage();

    if (storage && authData?.accessToken) {
      storage.setItem(ACCESS_TOKEN_KEY, authData.accessToken);

      if (authData.refreshToken) {
        storage.setItem(REFRESH_TOKEN_KEY, authData.refreshToken);
      }
    }

    return response.data;
  },

  register: async (userData: Record<string, any>) => {
    const response = await apiClient.post<ApiResponse<any>>(
      "/auth/register",
      userData,
    );
    return response.data;
  },

  getProfile: async () => {
    // Example GET request for logged in user's profile
    const response = await apiClient.get<ApiResponse<any>>("/auth/profile");
    return response.data;
  },

  logout: async () => {
    try {
      await apiClient.post<ApiResponse<{ message: string }>>("/auth/logout");
    } finally {
      clearStoredTokens();
    }
  },

  clearStoredTokens,
};
