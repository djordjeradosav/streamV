import React, { useRef } from 'react';
import { Movie } from '../../types';
import MovieCard from '../MovieCard/MovieCard';
import styles from './ContentRow.module.css';

interface ContentRowProps {
  title: string;
  movies: Movie[];
}

const ContentRow: React.FC<ContentRowProps> = ({ title, movies }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!movies.length) return null;

  const scroll = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 700, behavior: 'smooth' });
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.title}>
          <span className={styles.titleBar} />
          {title}
        </div>
        <button className={styles.seeAll}>See All →</button>
      </div>

      <div className={styles.rowWrapper}>
        <button
          className={`${styles.arrow} ${styles.left}`}
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
        >
          ‹
        </button>

        <div className={styles.scroll} ref={scrollRef}>
          {movies.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>

        <button
          className={`${styles.arrow} ${styles.right}`}
          onClick={() => scroll(1)}
          aria-label="Scroll right"
        >
          ›
        </button>
      </div>
    </section>
  );
};

export default ContentRow;
