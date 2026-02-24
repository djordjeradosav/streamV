import { useRef, useState } from 'react';
import { Movie } from '@/types';
import MovieCard from './MovieCard';

interface CategoryRowProps {
  label: string;
  movies: Movie[];
  onPlay: (movie: Movie) => void;
}

export default function CategoryRow({ label, movies, onPlay }: CategoryRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = 600;
    el.scrollBy({ left: dir === 'right' ? amount : -amount, behavior: 'smooth' });
  };

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 20);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 20);
  };

  const ArrowBtn = ({ dir }: { dir: 'left' | 'right' }) => {
    const visible = dir === 'left' ? canScrollLeft : canScrollRight;
    return (
      <button
        onClick={() => scroll(dir)}
        style={{
          position: 'absolute',
          top: '50%',
          [dir]: 0,
          transform: 'translateY(-50%)',
          zIndex: 5,
          width: '44px',
          height: '70px',
          background: `linear-gradient(to ${dir === 'right' ? 'left' : 'right'}, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.6) 60%, transparent 100%)`,
          border: 'none',
          color: '#fff',
          fontSize: '1.2rem',
          cursor: 'pointer',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.2s ease',
          pointerEvents: visible ? 'auto' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: dir === 'right' ? 'flex-end' : 'flex-start',
          padding: '0 8px',
        }}
      >
        {dir === 'left' ? '‹' : '›'}
      </button>
    );
  };

  return (
    <section style={{ marginBottom: '40px' }}>
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.3rem',
          letterSpacing: '0.12em',
          color: '#fff',
          marginBottom: '14px',
          paddingLeft: 'clamp(20px, 5vw, 60px)',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        {label}
        <span
          style={{
            display: 'inline-block',
            width: '28px',
            height: '2px',
            background: 'linear-gradient(90deg, var(--gold), transparent)',
          }}
        />
      </h2>
      <div style={{ position: 'relative' }}>
        <ArrowBtn dir="left" />
        <div
          ref={scrollRef}
          onScroll={onScroll}
          className="hide-scrollbar"
          style={{
            display: 'flex',
            gap: '12px',
            padding: '8px clamp(20px, 5vw, 60px) 44px',
            overflowX: 'auto',
          }}
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onPlay={onPlay} />
          ))}
        </div>
        <ArrowBtn dir="right" />
      </div>
    </section>
  );
}
