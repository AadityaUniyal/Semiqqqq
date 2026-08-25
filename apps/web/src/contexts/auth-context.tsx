'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { fetchApi, getStoredToken, setStoredTokens, clearStoredTokens } from '@/lib/api';

export interface User {
  id: string;
  email: string;
  full_name?: string | null;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  is_active: boolean;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  organizations: Organization[];
  currentOrg: Organization | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName?: string) => Promise<void>;
  logout: () => void;
  selectOrg: (org: Organization) => void;
  refreshUserData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [currentOrg, setCurrentOrg] = useState<Organization | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUserData = useCallback(async () => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setOrganizations([]);
      setCurrentOrg(null);
      setIsLoading(false);
      return;
    }

    try {
      const userData = await fetchApi<User>('/api/v1/auth/me');
      setUser(userData);

      try {
        const orgs = await fetchApi<Organization[]>('/api/v1/orgs');
        setOrganizations(orgs);

        const savedOrgId = localStorage.getItem('sentinel_current_org_id');
        const matchedOrg = orgs.find((o) => o.id === savedOrgId) || orgs[0] || null;
        setCurrentOrg(matchedOrg);
        if (matchedOrg) {
          localStorage.setItem('sentinel_current_org_id', matchedOrg.id);
        }
      } catch {
        // org fetch failed or no orgs
        setOrganizations([]);
      }
    } catch {
      clearStoredTokens();
      setUser(null);
      setOrganizations([]);
      setCurrentOrg(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  const login = async (email: string, password: string) => {
    const response = await fetchApi<{ access_token: string; refresh_token: string }>(
      '/api/v1/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }
    );

    setStoredTokens(response.access_token, response.refresh_token);
    await fetchUserData();
  };

  const register = async (email: string, password: string, fullName?: string) => {
    await fetchApi('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, full_name: fullName }),
    });

    // Auto login after registration
    await login(email, password);
  };

  const logout = () => {
    clearStoredTokens();
    setUser(null);
    setOrganizations([]);
    setCurrentOrg(null);
    window.location.href = '/login';
  };

  const selectOrg = (org: Organization) => {
    setCurrentOrg(org);
    localStorage.setItem('sentinel_current_org_id', org.id);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        organizations,
        currentOrg,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        selectOrg,
        refreshUserData: fetchUserData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
