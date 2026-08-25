const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface ApiErrorDetails {
  code?: string;
  message: string;
  details?: any;
}

export class ApiError extends Error {
  status: number;
  data?: ApiErrorDetails;

  constructor(status: number, message: string, data?: ApiErrorDetails) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('sentinel_access_token');
}

export function setStoredTokens(accessToken: string, refreshToken?: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('sentinel_access_token', accessToken);
  if (refreshToken) {
    localStorage.setItem('sentinel_refresh_token', refreshToken);
  }
}

export function clearStoredTokens(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('sentinel_access_token');
  localStorage.removeItem('sentinel_refresh_token');
  localStorage.removeItem('sentinel_current_org_id');
}

export async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options?.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${API_URL}${cleanEndpoint}`;

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorData: any = null;
    try {
      errorData = await response.json();
    } catch {
      // ignore parse error
    }

    const message = errorData?.detail || errorData?.message || `Request failed with status ${response.status}`;
    throw new ApiError(response.status, message, errorData);
  }

  // Handle empty responses
  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}
