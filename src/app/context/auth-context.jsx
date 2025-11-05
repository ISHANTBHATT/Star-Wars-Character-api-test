"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("auth_token");
    if (stored) {
      try {
        setToken(JSON.parse(stored));
      } catch {
        localStorage.removeItem("auth_token");
      }
    }
    setIsLoading(false);
  }, []);

  // Auto-refresh token on interval
  useEffect(() => {
    if (!token) return;

    const interval = setInterval(async () => {
      const timeUntilExpiry = token.expiresAt - Date.now();
      if (timeUntilExpiry < 300000) {
        // Refresh if less than 5 minutes left
        await refreshToken();
      }
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [token]);

  const login = useCallback(async (email, password) => {
    try {
      const { mockLogin } = await import("@/lib/auth");
      const newToken = mockLogin(email, password);
      if (newToken) {
        setToken(newToken);
        localStorage.setItem("auth_token", JSON.stringify(newToken));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    localStorage.removeItem("auth_token");
  }, []);

  const refreshToken = useCallback(async () => {
    if (!token) return false;
    try {
      const { mockRefreshToken } = await import("@/lib/auth");
      const newToken = mockRefreshToken(token.token);
      if (newToken) {
        setToken(newToken);
        localStorage.setItem("auth_token", JSON.stringify(newToken));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        token,
        isLoading,
        isAuthenticated: !!token,
        login,
        logout,
        refreshToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
