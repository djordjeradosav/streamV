import { useState } from 'react';
import { MOVIES, GENRES } from '@/data/movies';
import MovieCard from '@/components/MovieCard';
import VideoPlayer from '@/components/VideoPlayer';
import Footer from '@/components/Footer';
import { Movie } from '@/types';

const SORT_OPTIONS = ['Trending', 'Top Rated', 'Newest', 'A–Z'] as const;
type SortOption = typeof SORT_OPTIONS[number];

function sortMovies(movies: Movie[], sort: SortOption): Movie[] {
  switch (sort) {
    case 'Top Rated':
      return [...movies].sort((a, b) => b.score - a.score);
    case 'Newest':
      return [...movies].sort((a, b) => b.year - a.year);
    case 'A–Z':
      return [...movies].sort((a, b) => a.title.localeCompare(b.title));
    default:
      return movies;
  }
}

export default function BrowsePage() {
  const [activeGenre, setActiveGenre] = useState('All');
  const [sort, setSort] = useState<SortOption>('Trending');
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);

  const filtered = sortMovies(
    activeGenre === 'All' ? MOVIES : MOVIES.filter((m) => m.genre.includes(activeGenre)),
    sort
  );

  return (
    <div style={{ paddingTop: '88px', minHeight: '100vh' }}>
      {/* Header */}
      <div
        style={{
          padding: '0 clamp(20px, 5vw, 60px) 32px',
          borderBottom: '1px solid var(--border)',
          marginBottom: '32px',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
            fontWeight: 900,
            marginBottom: '6px',
          }}
        >
          Browse All Titles
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          {filtered.length} titles available
        </p>
      </div>

      {/* Filters */}
      <div
        style={{
          padding: '0 clamp(20px, 5vw, 60px)',
          marginBottom: '36px',
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
        }}
      >
        {/* Genre pills */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            flex: 1,
          }}
        >
          {GENRES.map((genre) => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                padding: '6px 16px',
                borderRadius: '20px',
                border: `1px solid ${activeGenre === genre ? 'var(--gold)' : 'var(--border)'}`,
                background: activeGenre === genre ? 'rgba(232,160,0,0.12)' : 'transparent',
                color: activeGenre === genre ? 'var(--gold)' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                if (activeGenre !== genre) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)';
                  e.currentTarget.style.color = '#fff';
                }
              }}
              onMouseLeave={(e) => {
                if (activeGenre !== genre) {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Sort select */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            color: 'var(--text)',
            fontFamily: 'var(--font-display)',
            fontSize: '0.78rem',
            letterSpacing: '0.1em',
            padding: '6px 14px',
            borderRadius: '6px',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      {/* Grid */}
      <div
        style={{
          padding: '0 clamp(20px, 5vw, 60px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '24px 16px',
          marginBottom: '60px',
        }}
      >
        {filtered.map((movie, i) => (
          <div
            key={movie.id}
            style={{
              animation: 'fadeIn 0.4s ease both',
              animationDelay: `${Math.min(i * 0.03, 0.5)}s`,
            }}
          >
            <MovieCard movie={movie} onPlay={setPlayingMovie} />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div
          style={{
            textAlign: 'center',
            padding: '80px 20px',
            color: 'var(--text-muted)',
          }}
        >
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🎬</div>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            No titles found for this genre yet.
          </p>
        </div>
      )}

      <Footer />

      {playingMovie && (
        <VideoPlayer movie={playingMovie} onClose={() => setPlayingMovie(null)} />
      )}
    </div>
  );
}
