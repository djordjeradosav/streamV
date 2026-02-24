import { useState } from 'react';
import { Movie } from '@/types';
import { useApp } from '@/context/AppContext';

interface MovieCardProps {
  movie: Movie;
  onPlay: (movie: Movie) => void;
  size?: 'sm' | 'md' | 'lg';
}

const SIZES = {
  sm: { width: 160, height: 240 },
  md: { width: 200, height: 300 },
  lg: { width: 240, height: 360 },
};

export default function MovieCard({ movie, onPlay, size = 'md' }: MovieCardProps) {
  const { toggleMyList, isInMyList, navigate, getProgress } = useApp();
  const [hovered, setHovered] = useState(false);
  const { width, height } = SIZES[size];
  const progress = getProgress(movie.id);
  const inList = isInMyList(movie.id);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        flexShrink: 0,
        width: `${width}px`,
        cursor: 'pointer',
        transform: hovered ? 'scale(1.07) translateY(-6px)' : 'scale(1)',
        transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        zIndex: hovered ? 10 : 1,
      }}
    >
      {/* Poster */}
      <div
        onClick={() => navigate('movie', movie.id)}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          borderRadius: '8px',
          background: movie.poster,
          position: 'relative',
          overflow: 'hidden',
          boxShadow: hovered
            ? '0 20px 55px rgba(0,0,0,0.8)'
            : '0 4px 20px rgba(0,0,0,0.4)',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        {/* Shine effect */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 30% 25%, rgba(255,255,255,0.07) 0%, transparent 65%)',
            pointerEvents: 'none',
          }}
        />

        {/* Bottom gradient */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '60%',
            background: 'linear-gradient(transparent, rgba(0,0,0,0.85))',
            pointerEvents: 'none',
          }}
        />

        {/* Title */}
        <div
          style={{
            position: 'absolute',
            bottom: progress > 0 ? '18px' : '12px',
            left: '10px',
            right: '10px',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#fff',
              lineHeight: 1.2,
            }}
          >
            {movie.title}
          </div>
        </div>

        {/* Watch progress bar */}
        {progress > 0 && (
          <div
            style={{
              position: 'absolute',
              bottom: '6px',
              left: '10px',
              right: '10px',
              height: '3px',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '2px',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress}%`,
                background: 'var(--gold)',
                borderRadius: '2px',
              }}
            />
          </div>
        )}

        {/* Badges */}
        {movie.isNew && (
          <div
            style={{
              position: 'absolute',
              top: '8px',
              left: '8px',
              background: 'var(--gold)',
              color: '#000',
              fontFamily: 'var(--font-display)',
              fontSize: '0.58rem',
              letterSpacing: '0.12em',
              padding: '2px 7px',
              borderRadius: '3px',
            }}
          >
            NEW
          </div>
        )}

        {/* Hover overlay */}
        {hovered && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'fadeInFast 0.15s ease',
            }}
          >
            <button
              onClick={(e) => { e.stopPropagation(); onPlay(movie); }}
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: 'rgba(232,160,0,0.9)',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 24px rgba(232,160,0,0.5)',
                transition: 'transform 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="black">
                <path d="M5 3l14 9-14 9z" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Hover info card */}
      {hovered && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: '50%',
            transform: 'translateX(-50%)',
            width: Math.max(width + 40, 240) + 'px',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '14px',
            zIndex: 20,
            boxShadow: '0 20px 60px rgba(0,0,0,0.9)',
            animation: 'fadeIn 0.18s ease',
          }}
        >
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)', fontSize: '0.85rem', letterSpacing: '0.05em' }}>
              {movie.score}%
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>•</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.72rem' }}>{movie.year}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>•</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.72rem' }}>{movie.duration}</span>
          </div>
          <p
            style={{
              color: '#bbb',
              fontSize: '0.72rem',
              lineHeight: 1.55,
              margin: '0 0 10px',
              fontStyle: 'italic',
            }}
            className="line-clamp-2"
          >
            {movie.description}
          </p>
          <div style={{ display: 'flex', gap: '6px', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
              {movie.genre.slice(0, 2).map((g) => (
                <span
                  key={g}
                  style={{
                    fontSize: '0.6rem',
                    color: 'var(--text-muted)',
                    border: '1px solid #2a2a2a',
                    padding: '2px 8px',
                    borderRadius: '20px',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '0.08em',
                  }}
                >
                  {g}
                </span>
              ))}
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); toggleMyList(movie.id); }}
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                border: `1px solid ${inList ? 'var(--gold)' : '#333'}`,
                background: inList ? 'rgba(232,160,0,0.15)' : 'transparent',
                color: inList ? 'var(--gold)' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
                fontSize: '0.7rem',
                transition: 'all 0.2s',
              }}
              title={inList ? 'Remove from list' : 'Add to list'}
            >
              {inList ? '✓' : '+'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
