import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export interface UserProfile {
  name: string;
  email: string;
  role: string;
}

interface AppContextValue {
  route: string;
  navigate: (to: string) => void;
  isDark: boolean;
  toggleTheme: () => void;
  favorites: string[];
  toggleFavorite: (slug: string) => void;
  isFavorite: (slug: string) => boolean;
  user: UserProfile | null;
  login: (user: UserProfile) => void;
  logout: () => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
}

const DEFAULT_FAVORITES = [
  'apadana-staircase-relief',
  'herat-royal-gathering',
  'sheikh-lotfollah-dome',
];

const AppContext = createContext<AppContextValue | null>(null);

function normalizeRoutePath(raw: string): string {
  if (!raw) return '/';
  return raw.startsWith('/') ? raw : `/${raw}`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<string>(() => {
    const path = window.location.pathname + window.location.search + window.location.hash;
    return normalizeRoutePath(path === '/' ? '/' : path);
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('mahshid-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mahshid-favorites');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return DEFAULT_FAVORITES;
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('mahshid-user');
      return saved ? (JSON.parse(saved) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    try {
      localStorage.setItem('mahshid-theme', isDark ? 'dark' : 'light');
    } catch {}
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem('mahshid-favorites', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname + window.location.search + window.location.hash;
      setRoute(normalizeRoutePath(path));
      if (!window.location.hash) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const normalized = normalizeRoutePath(to);
    const current = window.location.pathname + window.location.search + window.location.hash;
    if (current !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    if (!normalized.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }, []);

  const isFavorite = useCallback(
    (slug: string) => favorites.includes(slug),
    [favorites]
  );

  const login = useCallback((profile: UserProfile) => {
    setUser(profile);
    try {
      localStorage.setItem('mahshid-user', JSON.stringify(profile));
    } catch {}
    setAuthModalOpen(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem('mahshid-user');
    } catch {}
  }, []);

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        isDark,
        toggleTheme,
        favorites,
        toggleFavorite,
        isFavorite,
        user,
        login,
        logout,
        authModalOpen,
        setAuthModalOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
