import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { AppState, Page, WatchProgress } from '@/types';

// ── Initial State ──────────────────────────────────────────────────────────────
const initialState: AppState = {
  currentPage: 'home',
  selectedMovieId: null,
  myList: [],
  watchHistory: [],
  searchQuery: '',
  activeGenre: 'All',
  user: {
    id: '1',
    name: 'Alex Chen',
    email: 'alex@streamvault.tv',
    avatar: 'AC',
    plan: 'Premium',
  },
};

// ── Action Types ───────────────────────────────────────────────────────────────
type Action =
  | { type: 'SET_PAGE'; page: Page }
  | { type: 'SELECT_MOVIE'; id: number | null }
  | { type: 'TOGGLE_MY_LIST'; id: number }
  | { type: 'UPDATE_PROGRESS'; progress: WatchProgress }
  | { type: 'SET_SEARCH'; query: string }
  | { type: 'SET_GENRE'; genre: string };

// ── Reducer ────────────────────────────────────────────────────────────────────
function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_PAGE':
      return { ...state, currentPage: action.page };
    case 'SELECT_MOVIE':
      return { ...state, selectedMovieId: action.id };
    case 'TOGGLE_MY_LIST':
      return {
        ...state,
        myList: state.myList.includes(action.id)
          ? state.myList.filter((id) => id !== action.id)
          : [...state.myList, action.id],
      };
    case 'UPDATE_PROGRESS': {
      const existing = state.watchHistory.findIndex(
        (w) => w.movieId === action.progress.movieId
      );
      const updated = [...state.watchHistory];
      if (existing >= 0) {
        updated[existing] = action.progress;
      } else {
        updated.push(action.progress);
      }
      return { ...state, watchHistory: updated };
    }
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.query };
    case 'SET_GENRE':
      return { ...state, activeGenre: action.genre };
    default:
      return state;
  }
}

// ── Context ────────────────────────────────────────────────────────────────────
interface AppContextValue {
  state: AppState;
  navigate: (page: Page, movieId?: number) => void;
  selectMovie: (id: number | null) => void;
  toggleMyList: (id: number) => void;
  updateProgress: (progress: WatchProgress) => void;
  setSearch: (query: string) => void;
  setGenre: (genre: string) => void;
  isInMyList: (id: number) => boolean;
  getProgress: (id: number) => number;
}

const AppContext = createContext<AppContextValue | null>(null);

// ── Provider ───────────────────────────────────────────────────────────────────
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const navigate = useCallback((page: Page, movieId?: number) => {
    dispatch({ type: 'SET_PAGE', page });
    if (movieId !== undefined) dispatch({ type: 'SELECT_MOVIE', id: movieId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const selectMovie = useCallback((id: number | null) => {
    dispatch({ type: 'SELECT_MOVIE', id });
  }, []);

  const toggleMyList = useCallback((id: number) => {
    dispatch({ type: 'TOGGLE_MY_LIST', id });
  }, []);

  const updateProgress = useCallback((progress: WatchProgress) => {
    dispatch({ type: 'UPDATE_PROGRESS', progress });
  }, []);

  const setSearch = useCallback((query: string) => {
    dispatch({ type: 'SET_SEARCH', query });
  }, []);

  const setGenre = useCallback((genre: string) => {
    dispatch({ type: 'SET_GENRE', genre });
  }, []);

  const isInMyList = useCallback(
    (id: number) => state.myList.includes(id),
    [state.myList]
  );

  const getProgress = useCallback(
    (id: number) => {
      const entry = state.watchHistory.find((w) => w.movieId === id);
      return entry?.progress ?? 0;
    },
    [state.watchHistory]
  );

  return (
    <AppContext.Provider
      value={{
        state,
        navigate,
        selectMovie,
        toggleMyList,
        updateProgress,
        setSearch,
        setGenre,
        isInMyList,
        getProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────────────────────────
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
