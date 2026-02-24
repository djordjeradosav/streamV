import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { getMovieById, MOVIES } from '@/data/movies';
import VideoPlayer from '@/components/VideoPlayer';
import MovieCard from '@/components/MovieCard';
import Footer from '@/components/Footer';
import { Movie } from '@/types';

export default function MoviePage() {
  const { state, toggleMyList, isInMyList, navigate, getProgress } = useApp();
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);
  const movie = getMovieById(state.selectedMovieId ?? 0);

  if (!movie) {
    return (
      <div style={{ paddingTop: '120px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Movie not found.</p>
        <button onClick={() => navigate('home')} style={{ color: 'var(--gold)', marginTop: '16px', cursor: 'pointer', border: 'none', background: 'none', fontFamily: 'var(--font-display)', letterSpacing: '0.12em' }}>
          ← BACK HOME
        </button>
      </div>
    );
  }

  const inList = isInMyList(movie.id);
  const progress = getProgress(movie.id);

  // Related movies (same genre, exclude current)
  const related = MOVIES
    .filter((m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g)))
    .slice(0, 6);

  return (
    <div>
      {/* Hero backdrop */}
      <div
        style={{
          position: 'relative',
          height: 'min(70vh, 600px)',
          background: movie.backdrop,
          overflow: 'hidden',
        }}
      >
        {/* Grain */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
            opacity: 0.5,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0.2) 60%, transparent 100%), linear-gradient(to top, #0a0a0a 0%, transparent 50%)',
            pointerEvents: 'none',
          }}
        />

        {/* Back button */}
        <button
          onClick={() => navigate('home')}
          style={{
            position: 'absolute',
            top: '88px',
            left: 'clamp(20px, 5vw, 60px)',
            background: 'rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#ddd',
            fontFamily: 'var(--font-display)',
            fontSize: '0.8rem',
            letterSpacing: '0.12em',
            padding: '8px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
            backdropFilter: 'blur(8px)',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = '#ddd'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
        >
          ← BACK
        </button>

        {/* Abstract visual element */}
        <div
          style={{
            position: 'absolute',
            right: '10%',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '280px',
            height: '420px',
            borderRadius: '12px',
            background: movie.poster,
            boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
            animation: 'slideInRight 0.6s ease both',
          }}
        >
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 25%, rgba(255,255,255,0.07) 0%, transparent 65%)', borderRadius: '12px' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', borderRadius: '0 0 12px 12px' }} />
          <div style={{ position: 'absolute', bottom: '20px', left: '16px', right: '16px' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>{movie.title}</div>
            <div style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)', fontSize: '0.8rem', marginTop: '4px' }}>{movie.year}</div>
          </div>
        </div>
      </div>

      {/* Info panel */}
      <div
        style={{
          padding: '0 clamp(20px, 5vw, 60px)',
          marginTop: '-80px',
          position: 'relative',
          zIndex: 1,
          maxWidth: '750px',
          animation: 'fadeIn 0.6s ease both',
        }}
      >
        {/* Badges */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
          <span style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)', fontSize: '1.1rem', background: 'rgba(232,160,0,0.12)', border: '1px solid rgba(232,160,0,0.3)', padding: '3px 10px', borderRadius: '4px' }}>
            {movie.score}%
          </span>
          {movie.isNew && <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.12em', background: 'var(--gold)', color: '#000', padding: '4px 10px', borderRadius: '3px' }}>NEW</span>}
          <span style={{ border: '1px solid #444', color: 'var(--text-secondary)', fontSize: '0.75rem', padding: '3px 8px', borderRadius: '3px' }}>{movie.rating}</span>
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
            fontWeight: 900,
            lineHeight: 1.05,
            marginBottom: '12px',
          }}
        >
          {movie.title}
        </h1>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          <span>{movie.year}</span>
          <span style={{ color: 'var(--text-muted)' }}>•</span>
          <span>{movie.duration}</span>
          <span style={{ color: 'var(--text-muted)' }}>•</span>
          <span>{movie.language}</span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
          {movie.genre.map((g) => (
            <span key={g} style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.1em', padding: '4px 12px', borderRadius: '20px', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>{g}</span>
          ))}
        </div>

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.8, color: '#ccc', fontStyle: 'italic', marginBottom: '32px' }}>
          {movie.longDescription}
        </p>

        {/* CTA buttons */}
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '40px' }}>
          <button
            onClick={() => setPlayingMovie(movie)}
            style={{
              background: 'var(--gold)',
              color: '#000',
              padding: '14px 40px',
              borderRadius: '6px',
              fontFamily: 'var(--font-display)',
              fontSize: '1.05rem',
              letterSpacing: '0.14em',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 6px 30px rgba(232,160,0,0.35)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--gold-light)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="black"><path d="M5 3l14 9-14 9z" /></svg>
            {progress > 0 ? `RESUME (${Math.round(progress)}%)` : 'PLAY NOW'}
          </button>

          <button
            onClick={() => toggleMyList(movie.id)}
            style={{
              background: inList ? 'rgba(232,160,0,0.1)' : 'rgba(255,255,255,0.08)',
              color: inList ? 'var(--gold)' : '#fff',
              padding: '14px 28px',
              borderRadius: '6px',
              fontFamily: 'var(--font-display)',
              fontSize: '1.05rem',
              letterSpacing: '0.14em',
              border: `1px solid ${inList ? 'var(--gold)' : 'rgba(255,255,255,0.18)'}`,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s',
            }}
          >
            {inList ? '✓ IN MY LIST' : '+ MY LIST'}
          </button>
        </div>

        {/* Progress bar if watching */}
        {progress > 0 && (
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--text-muted)' }}>PROGRESS</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', color: 'var(--gold)' }}>{Math.round(progress)}%</span>
            </div>
            <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
              <div style={{ height: '100%', width: `${progress}%`, background: 'var(--gold)', borderRadius: '2px', transition: 'width 0.3s ease' }} />
            </div>
          </div>
        )}

        {/* Cast & Crew */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '24px',
            padding: '24px',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            marginBottom: '48px',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.15em', color: 'var(--text-muted)', marginBottom: '8px' }}>DIRECTOR</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem', color: 'var(--text)' }}>{movie.director}</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.15em', color: 'var(--text-muted)', marginBottom: '8px' }}>CAST</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {movie.cast.join(' · ')}
            </div>
          </div>
          {movie.tags && movie.tags.length > 0 && (
            <div style={{ gridColumn: '1/-1' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.15em', color: 'var(--text-muted)', marginBottom: '8px' }}>THEMES</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {movie.tags.map((tag) => (
                  <span key={tag} style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--text-muted)', border: '1px solid #2a2a2a', padding: '3px 10px', borderRadius: '20px' }}>{tag}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related movies */}
      {related.length > 0 && (
        <div style={{ padding: '0 clamp(20px, 5vw, 60px)', marginBottom: '60px' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.3rem',
              letterSpacing: '0.12em',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            More Like This
            <span style={{ display: 'inline-block', width: '24px', height: '2px', background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
          </h2>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            {related.map((m) => (
              <MovieCard key={m.id} movie={m} onPlay={setPlayingMovie} />
            ))}
          </div>
        </div>
      )}

      <Footer />

      {playingMovie && (
        <VideoPlayer movie={playingMovie} onClose={() => setPlayingMovie(null)} />
      )}
    </div>
  );
}
