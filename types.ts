export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
}

export interface ImagePost {
  id: string;
  userId: string;
  username: string; // Denormalized for easier display
  url: string;
  title: string;
  description?: string;
  tags: string[];
  createdAt: number;
  width?: number; // Optional for masonry aspect ratio logic if needed
  height?: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export enum RoutePath {
  HOME = '/',
  LOGIN = '/login',
  SIGNUP = '/signup',
  PROFILE = '/profile', // Private profile
  PUBLIC_PROFILE = '/u/:username', // Public profile
}
