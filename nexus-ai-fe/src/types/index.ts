// User types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isActive?: boolean;
  lastLoginAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
  sessionId?: string;
}

export interface SignupData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  sessionId?: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    message: string;
    user: User;
  };
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Session types
export interface GuestSession {
  sessionId: string;
  data: Record<string, unknown>;
  expiresAt: string;
}

export interface SessionState {
  sessionId: string | null;
  isGuest: boolean;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

export interface ApiError {
  success: false;
  statusCode: number;
  message: string;
  errors?: unknown;
  timestamp: string;
  path: string;
}

// Action card types
export interface ActionCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  color: string;
}