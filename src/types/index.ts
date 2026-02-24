export interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string[];
  rating: string;
  score: number;
  duration: string;
  description: string;
  longDescription: string;
  backdrop: string;
  poster: string;
  cast: string[];
  director: string;
  language: string;
  featured?: boolean;
  isNew?: boolean;
  trending?: boolean;
  tags?: string[];
}

export interface Category {
  id: string;
  label: string;
  movieIds: number[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: 'Free' | 'Standard' | 'Premium';
}

export interface WatchProgress {
  movieId: number;
  progress: number; // 0-100
  lastWatched: Date;
}

export type Page = 'home' | 'browse' | 'mylist' | 'search' | 'movie';

export interface AppState {
  currentPage: Page;
  selectedMovieId: number | null;
  myList: number[];
  watchHistory: WatchProgress[];
  searchQuery: string;
  activeGenre: string;
  user: User;
}
