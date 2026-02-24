import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { getMoviesByIds } from '@/data/movies';
import MovieCard from '@/components/MovieCard';
import VideoPlayer from '@/components/VideoPlayer';
import Footer from '@/components/Footer';
import { Movie } from '@/types';

export default function MyListPage() {
  const { state, navigate } = useApp();
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);
  const movies = getMoviesByIds(state.myList);

  return (
    <div style={{ paddingTop: '88px', minHeight: '100vh' }}>
      <div style={{ padding: '0 clamp(20px, 5vw, 60px) 40px' }}>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
            fontWeight: 900,
            marginBottom: '6px',
          }}
        >
          My List
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '36px' }}>
          {movies.length} {movies.length === 1 ? 'title' : 'titles'} saved
        </p>

        {movies.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '100px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '20px',
              animation: 'fadeIn 0.5s ease',
            }}
          >
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              <line x1="12" y1="9" x2="12" y2="15" />
              <line x1="9" y1="12" x2="15" y2="12" />
            </svg>
            <div>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                Your list is empty
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Browse titles and click + to save them here
              </p>
            </div>
            <button
              onClick={() => navigate('browse')}
              style={{
                background: 'var(--gold)',
                color: '#000',
                padding: '12px 30px',
                borderRadius: '6px',
                fontFamily: 'var(--font-display)',
                fontSize: '0.95rem',
                letterSpacing: '0.12em',
                border: 'none',
                cursor: 'pointer',
                marginTop: '8px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--gold-light)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              BROWSE ALL TITLES
            </button>
          </div>
        ) : (
          <>
            {/* Continue watching section */}
            {state.watchHistory.length > 0 && (
              <div style={{ marginBottom: '48px' }}>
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
                  Continue Watching
                  <span style={{ display: 'inline-block', width: '24px', height: '2px', background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
                </h2>
                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                  {state.watchHistory
                    .filter((w) => w.progress > 0 && w.progress < 95)
                    .sort((a, b) => new Date(b.lastWatched).getTime() - new Date(a.lastWatched).getTime())
                    .slice(0, 4)
                    .map((entry) => {
                      const m = getMoviesByIds([entry.movieId])[0];
                      if (!m) return null;
                      return (
                        <div key={m.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '200px' }}>
                          <MovieCard movie={m} onPlay={setPlayingMovie} />
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-display)', letterSpacing: '0.1em' }}>
                            {Math.round(entry.progress)}% WATCHED
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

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
              Saved Titles
              <span style={{ display: 'inline-block', width: '24px', height: '2px', background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
                gap: '24px 16px',
              }}
            >
              {movies.map((movie, i) => (
                <div key={movie.id} style={{ animation: 'fadeIn 0.4s ease both', animationDelay: `${i * 0.05}s` }}>
                  <MovieCard movie={movie} onPlay={setPlayingMovie} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />

      {playingMovie && (
        <VideoPlayer movie={playingMovie} onClose={() => setPlayingMovie(null)} />
      )}
    </div>
  );
}
