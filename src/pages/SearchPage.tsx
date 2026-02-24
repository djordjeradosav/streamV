import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { searchMovies, MOVIES } from '@/data/movies';
import MovieCard from '@/components/MovieCard';
import VideoPlayer from '@/components/VideoPlayer';
import Footer from '@/components/Footer';
import { Movie } from '@/types';
import { useDebounce } from '@/hooks';

export default function SearchPage() {
  const { state, setSearch } = useApp();
  const [localQuery, setLocalQuery] = useState(state.searchQuery);
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);
  const debouncedQuery = useDebounce(localQuery, 250);
  const results = debouncedQuery.trim() ? searchMovies(debouncedQuery) : [];

  useEffect(() => {
    setSearch(localQuery);
  }, [localQuery, setSearch]);

  const suggestions = ['Sci-Fi', 'Drama', 'Horror', 'Action', 'Thriller', 'Fantasy', 'Denis Villeneuve', 'Barry Jenkins'];

  return (
    <div style={{ paddingTop: '88px', minHeight: '100vh' }}>
      <div style={{ padding: '0 clamp(20px, 5vw, 60px) 40px' }}>

        {/* Big search input */}
        <div style={{ marginBottom: '40px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-hover)',
              borderRadius: '10px',
              padding: '16px 20px',
              maxWidth: '700px',
              transition: 'border-color 0.2s',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              autoFocus
              placeholder="Search titles, genres, directors, cast…"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                outline: 'none',
                fontSize: '1.1rem',
                color: 'var(--text)',
              }}
            />
            {localQuery && (
              <button
                onClick={() => setLocalQuery('')}
                style={{ color: 'var(--text-muted)', cursor: 'pointer', border: 'none', background: 'none', fontSize: '1rem' }}
              >
                ✕
              </button>
            )}
          </div>

          {/* Suggestions */}
          {!localQuery && (
            <div style={{ marginTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', alignSelf: 'center', marginRight: '4px' }}>Try:</span>
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => setLocalQuery(s)}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.08em',
                    padding: '5px 14px',
                    borderRadius: '20px',
                    border: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                    background: 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.18s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Results */}
        {debouncedQuery.trim() ? (
          <>
            <div style={{ marginBottom: '24px' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                {results.length > 0
                  ? `${results.length} result${results.length > 1 ? 's' : ''} for `
                  : 'No results for '}
                <span style={{ color: '#fff', fontStyle: 'italic', fontFamily: 'var(--font-serif)' }}>
                  "{debouncedQuery}"
                </span>
              </span>
            </div>

            {results.length > 0 ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
                  gap: '24px 16px',
                }}
              >
                {results.map((movie, i) => (
                  <div key={movie.id} style={{ animation: 'fadeIn 0.3s ease both', animationDelay: `${i * 0.04}s` }}>
                    <MovieCard movie={movie} onPlay={setPlayingMovie} />
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  textAlign: 'center',
                  padding: '80px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '14px',
                }}
              >
                <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                  No titles matched your search.
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                  Try a different title, genre, or director name.
                </p>
              </div>
            )}
          </>
        ) : (
          // Show trending when no query
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
                letterSpacing: '0.12em',
                color: '#fff',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              Trending Today
              <span style={{ display: 'inline-block', width: '24px', height: '2px', background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
                gap: '24px 16px',
              }}
            >
              {MOVIES.filter((m) => m.trending).map((movie, i) => (
                <div key={movie.id} style={{ animation: 'fadeIn 0.4s ease both', animationDelay: `${i * 0.05}s` }}>
                  <MovieCard movie={movie} onPlay={setPlayingMovie} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />

      {playingMovie && (
        <VideoPlayer movie={playingMovie} onClose={() => setPlayingMovie(null)} />
      )}
    </div>
  );
}
