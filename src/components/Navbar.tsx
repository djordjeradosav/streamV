import { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useScrolled, useDebounce } from '@/hooks';
import { searchMovies } from '@/data/movies';
import { Movie } from '@/types';

export default function Navbar() {
  const { state, navigate, setSearch } = useApp();
  const scrolled = useScrolled(60);
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [results, setResults] = useState<Movie[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const debouncedQuery = useDebounce(query, 200);

  useEffect(() => {
    setResults(searchMovies(debouncedQuery).slice(0, 6));
  }, [debouncedQuery]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setSearch(e.target.value);
  };

  const handleResultClick = (movie: Movie) => {
    navigate('movie', movie.id);
    setQuery('');
    setFocused(false);
  };

  const handleSearchSubmit = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && query.trim()) {
      navigate('search');
      setFocused(false);
    }
  };

  const navLinks = [
    { label: 'Home', page: 'home' as const },
    { label: 'Browse', page: 'browse' as const },
    { label: 'My List', page: 'mylist' as const },
  ];

  return (
    <nav
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        padding: '0 clamp(20px, 5vw, 60px)',
        gap: '32px',
        background: scrolled
          ? 'rgba(10,10,10,0.97)'
          : 'linear-gradient(rgba(0,0,0,0.7), transparent)',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        transition: 'background 0.4s ease, border 0.4s ease',
      }}
    >
      {/* Logo */}
      <button
        onClick={() => navigate('home')}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.6rem',
          letterSpacing: '0.22em',
          background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          flexShrink: 0,
          cursor: 'pointer',
        }}
      >
        STREAMVAULT
      </button>

      {/* Nav links — hidden on small screens */}
      <div
        style={{
          display: 'flex',
          gap: '20px',
          flex: 1,
        }}
        className="nav-links"
      >
        {navLinks.map(({ label, page }) => (
          <button
            key={page}
            onClick={() => navigate(page)}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.88rem',
              letterSpacing: '0.12em',
              color: state.currentPage === page ? '#fff' : 'var(--text-secondary)',
              padding: '4px 0',
              borderBottom: state.currentPage === page
                ? '2px solid var(--gold)'
                : '2px solid transparent',
              transition: 'color var(--transition), border-color var(--transition)',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              if (state.currentPage !== page)
                (e.currentTarget as HTMLButtonElement).style.color = '#ddd';
            }}
            onMouseLeave={(e) => {
              if (state.currentPage !== page)
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)';
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div ref={searchRef} style={{ position: 'relative', flexShrink: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: focused ? 'rgba(255,255,255,0.09)' : 'transparent',
            border: `1px solid ${focused ? 'rgba(255,255,255,0.25)' : 'transparent'}`,
            borderRadius: '6px',
            padding: '6px 12px',
            transition: 'all 0.3s ease',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            placeholder="Search titles, directors…"
            value={query}
            onChange={handleSearch}
            onFocus={() => setFocused(true)}
            onKeyDown={handleSearchSubmit}
            style={{
              background: 'none',
              border: 'none',
              outline: 'none',
              color: 'var(--text)',
              fontSize: '0.82rem',
              width: focused ? '200px' : '130px',
              transition: 'width 0.3s ease',
            }}
          />
          {query && (
            <button
              onClick={() => { setQuery(''); setSearch(''); }}
              style={{ color: 'var(--text-muted)', fontSize: '0.8rem', cursor: 'pointer' }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Dropdown results */}
        {focused && results.length > 0 && (
          <div
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              right: 0,
              width: '320px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0,0,0,0.85)',
              animation: 'fadeIn 0.18s ease',
            }}
          >
            <div style={{ padding: '8px 14px 6px', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-display)', letterSpacing: '0.15em' }}>
                RESULTS
              </span>
            </div>
            {results.map((movie) => (
              <div
                key={movie.id}
                onClick={() => handleResultClick(movie)}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '10px 14px',
                  cursor: 'pointer',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <div
                  style={{
                    width: '34px',
                    height: '48px',
                    borderRadius: '4px',
                    background: movie.poster,
                    flexShrink: 0,
                  }}
                />
                <div style={{ overflow: 'hidden' }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {movie.title}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', marginTop: '2px' }}>
                    {movie.year} · {movie.genre.slice(0, 2).join(', ')}
                  </div>
                </div>
                <div style={{ marginLeft: 'auto', color: 'var(--gold)', fontFamily: 'var(--font-display)', fontSize: '0.8rem', alignSelf: 'center', flexShrink: 0 }}>
                  {movie.score}%
                </div>
              </div>
            ))}
            {query.trim() && (
              <div
                onClick={() => { navigate('search'); setFocused(false); }}
                style={{
                  padding: '10px 14px',
                  borderTop: '1px solid var(--border)',
                  color: 'var(--gold)',
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                VIEW ALL RESULTS FOR "{query.toUpperCase()}"
              </div>
            )}
          </div>
        )}
      </div>

      {/* My List count badge */}
      {state.myList.length > 0 && (
        <button
          onClick={() => navigate('mylist')}
          style={{
            position: 'relative',
            width: '36px',
            height: '36px',
            borderRadius: '6px',
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--gold)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          <span style={{
            position: 'absolute',
            top: '-6px',
            right: '-6px',
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            background: 'var(--gold)',
            color: '#000',
            fontSize: '0.6rem',
            fontFamily: 'var(--font-display)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {state.myList.length}
          </span>
        </button>
      )}

      {/* User avatar */}
      <div
        style={{
          position: 'relative',
          flexShrink: 0,
        }}
        onMouseEnter={() => setMenuOpen(true)}
        onMouseLeave={() => setMenuOpen(false)}
      >
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '6px',
            background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-display)',
            fontSize: '0.85rem',
            color: '#000',
            cursor: 'pointer',
          }}
        >
          {state.user.avatar}
        </div>

        {menuOpen && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '8px',
              width: '200px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
              animation: 'fadeIn 0.15s ease',
            }}
          >
            <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', color: 'var(--text)' }}>
                {state.user.name}
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', marginTop: '2px' }}>
                {state.user.plan} Plan
              </div>
            </div>
            {['Account', 'Settings', 'Help', 'Sign Out'].map((item) => (
              <div
                key={item}
                style={{
                  padding: '10px 16px',
                  fontSize: '0.82rem',
                  color: item === 'Sign Out' ? '#ff6b6b' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                  borderBottom: item === 'Help' ? '1px solid var(--border)' : 'none',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
