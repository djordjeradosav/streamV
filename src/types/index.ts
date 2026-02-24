export interface Movie {
  id: number;
  title: string;
  genre: string;
  year: number;
  rating: string;
  description: string;
  thumbnail: string;
  hero: string | null;
  featured: boolean;
  duration?: string;
  cast?: string[];
  director?: string;
  tags?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: 'free' | 'basic' | 'premium';
}

export type Page = 'home' | 'browse' | 'watchlist' | 'search';

export type Genre =
  | 'All'
  | 'Action'
  | 'Drama'
  | 'Sci-Fi'
  | 'Horror'
  | 'Comedy'
  | 'Thriller';
