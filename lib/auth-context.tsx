"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { AuthService, LoginResponse } from "@/services/auth.service";

export type UserRole = "admin" | "employee";

export interface User {
  id: string;
  username: string;
  fullName: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  isLoadingAuth: boolean;
}

const AUTH_USER_KEY = "auth_user";
const ACCESS_TOKEN_KEY = "access_token";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function mapBackendRoleToFrontendRole(
  role: string | null | undefined,
): UserRole {
  return role?.toLowerCase() === "manager" ? "admin" : "employee";
}

function mapUserFromLoginData(loginData: LoginResponse): User {
  return {
    id: loginData.user.UserID,
    username: loginData.user.Username,
    fullName: loginData.user.Username,
    role: mapBackendRoleToFrontendRole(loginData.user.Role),
  };
}

function clearStoredUser() {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.removeItem(AUTH_USER_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") {
      setIsLoadingAuth(false);
      return;
    }

    const storedToken = localStorage.getItem(ACCESS_TOKEN_KEY);
    const storedUser = localStorage.getItem(AUTH_USER_KEY);

    if (storedToken && storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser) as User;
        if (parsedUser?.id && parsedUser?.username && parsedUser?.role) {
          setUser(parsedUser);
        } else {
          clearStoredUser();
          AuthService.clearStoredTokens();
        }
      } catch {
        clearStoredUser();
        AuthService.clearStoredTokens();
      }
    }

    setIsLoadingAuth(false);
  }, []);

  const login = async (
    username: string,
    password: string,
  ): Promise<boolean> => {
    try {
      const response = await AuthService.login({ username, password });
      const loginData = response.data;

      if (!response.success || !loginData?.accessToken || !loginData.user) {
        return false;
      }

      const mappedUser = mapUserFromLoginData(loginData);
      setUser(mappedUser);

      if (typeof window !== "undefined") {
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(mappedUser));
      }

      return true;
    } catch {
      return false;
    }
  };

  const logout = async () => {
    try {
      await AuthService.logout();
    } finally {
      clearStoredUser();
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        isLoadingAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
