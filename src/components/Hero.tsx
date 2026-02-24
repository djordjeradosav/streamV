import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { MOVIES } from '@/data/movies';
import { useInterval } from '@/hooks';
import { Movie } from '@/types';

const FEATURED_IDS = [1, 3, 8, 11, 14];
const FEATURED = FEATURED_IDS.map((id) => MOVIES.find((m) => m.id === id)!);

interface HeroProps {
  onPlay: (movie: Movie) => void;
}

export default function Hero({ onPlay }: HeroProps) {
  const { toggleMyList, isInMyList, navigate } = useApp();
  const [idx, setIdx] = useState(0);

  useInterval(() => {
    setIdx((i) => (i + 1) % FEATURED.length);
  }, 8000);

  const movie = FEATURED[idx];

  return (
    <section
      style={{
        position: 'relative',
        height: 'min(90vh, 780px)',
        overflow: 'hidden',
        background: '#0a0a0a',
      }}
    >
      {/* Backdrops */}
      {FEATURED.map((m, i) => (
        <div
          key={m.id}
          style={{
            position: 'absolute',
            inset: 0,
            background: m.backdrop,
            opacity: i === idx ? 1 : 0,
            transition: 'opacity 1.2s ease',
            animation: i === idx ? 'heroPan 8s ease forwards' : 'none',
          }}
        />
      ))}

      {/* Grain */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
          opacity: 0.6,
          pointerEvents: 'none',
        }}
      />

      {/* Gradient overlays */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.45) 55%, rgba(10,10,10,0.05) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '40%',
          background: 'linear-gradient(transparent, #0a0a0a)',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        key={idx}
        style={{
          position: 'absolute',
          bottom: '18%',
          left: 'clamp(20px, 5vw, 60px)',
          maxWidth: '540px',
          animation: 'slideUp 0.7s ease both',
        }}
      >
        {movie.isNew && (
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.8rem',
              letterSpacing: '0.3em',
              color: 'var(--gold)',
              marginBottom: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: 'var(--gold)',
                animation: 'pulse 2s ease infinite',
                display: 'inline-block',
              }}
            />
            NOW STREAMING
          </div>
        )}

        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.4rem, 4.5vw, 4rem)',
            fontWeight: 900,
            lineHeight: 1.06,
            color: '#fff',
            marginBottom: '16px',
            textShadow: '0 2px 30px rgba(0,0,0,0.4)',
          }}
        >
          {movie.title}
        </h1>

        <div
          style={{
            display: 'flex',
            gap: '10px',
            alignItems: 'center',
            marginBottom: '18px',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--gold)',
              fontSize: '1rem',
              letterSpacing: '0.05em',
              background: 'rgba(232,160,0,0.12)',
              border: '1px solid rgba(232,160,0,0.3)',
              padding: '2px 8px',
              borderRadius: '3px',
            }}
          >
            {movie.score}%
          </span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{movie.year}</span>
          <span style={{ color: 'var(--text-muted)' }}>•</span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{movie.duration}</span>
          <span style={{ color: 'var(--text-muted)' }}>•</span>
          <span
            style={{
              border: '1px solid #444',
              color: 'var(--text-secondary)',
              fontSize: '0.72rem',
              padding: '2px 6px',
              borderRadius: '3px',
            }}
          >
            {movie.rating}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
          {movie.genre.map((g) => (
            <span
              key={g}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.7rem',
                letterSpacing: '0.12em',
                color: 'var(--text-secondary)',
                border: '1px solid rgba(255,255,255,0.15)',
                padding: '3px 10px',
                borderRadius: '20px',
              }}
            >
              {g}
            </span>
          ))}
        </div>

        <p
          style={{
            color: '#ccc',
            fontSize: '0.92rem',
            lineHeight: 1.75,
            marginBottom: '30px',
            fontStyle: 'italic',
          }}
          className="line-clamp-3"
        >
          {movie.description}
        </p>

        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <button
            onClick={() => onPlay(movie)}
            style={{
              background: 'var(--gold)',
              color: '#000',
              padding: '13px 36px',
              borderRadius: '6px',
              fontFamily: 'var(--font-display)',
              fontSize: '1.05rem',
              letterSpacing: '0.14em',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 6px 30px rgba(232,160,0,0.35)',
              transition: 'all 0.2s ease',
              border: 'none',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--gold-light)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 10px 40px rgba(232,160,0,0.45)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--gold)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 30px rgba(232,160,0,0.35)';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="black">
              <path d="M5 3l14 9-14 9z" />
            </svg>
            PLAY NOW
          </button>

          <button
            onClick={() => navigate('movie', movie.id)}
            style={{
              background: 'rgba(255,255,255,0.1)',
              color: '#fff',
              padding: '13px 28px',
              borderRadius: '6px',
              fontFamily: 'var(--font-display)',
              fontSize: '1.05rem',
              letterSpacing: '0.14em',
              border: '1px solid rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.2s ease',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
          >
            MORE INFO
          </button>

          <button
            onClick={() => toggleMyList(movie.id)}
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '6px',
              border: `1px solid ${isInMyList(movie.id) ? 'var(--gold)' : 'rgba(255,255,255,0.2)'}`,
              background: isInMyList(movie.id) ? 'rgba(232,160,0,0.15)' : 'rgba(255,255,255,0.08)',
              color: isInMyList(movie.id) ? 'var(--gold)' : '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              backdropFilter: 'blur(10px)',
            }}
            title={isInMyList(movie.id) ? 'Remove from My List' : 'Add to My List'}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill={isInMyList(movie.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {isInMyList(movie.id)
                ? <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                : <><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /><line x1="12" y1="9" x2="12" y2="15" /><line x1="9" y1="12" x2="15" y2="12" /></>
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Slide dots */}
      <div
        style={{
          position: 'absolute',
          bottom: '8%',
          right: 'clamp(20px, 5vw, 60px)',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
        }}
      >
        {FEATURED.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            style={{
              width: i === idx ? '26px' : '7px',
              height: '7px',
              borderRadius: '4px',
              background: i === idx ? 'var(--gold)' : '#444',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>

      {/* Progress bar for current slide */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'rgba(255,255,255,0.08)',
        }}
      >
        <div
          key={idx}
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, var(--gold), var(--gold-light))',
            animation: 'progressBar 8s linear forwards',
          }}
        />
      </div>
    </section>
  );
}
