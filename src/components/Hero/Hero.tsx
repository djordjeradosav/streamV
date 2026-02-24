import React, { useState, useEffect } from 'react';
import { Movie } from '../../types';
import styles from './Hero.module.css';

interface HeroProps {
  movie: Movie;
  onInfo: (m: Movie) => void;
  onPlay: (m: Movie) => void;
}

const Hero: React.FC<HeroProps> = ({ movie, onInfo, onPlay }) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setZoomed(true), 80);
    return () => clearTimeout(t);
  }, [movie.id]);

  return (
    <section className={styles.hero}>
      {/* Background */}
      <div
        className={`${styles.bg} ${zoomed ? styles.zoomed : ''}`}
        style={{ backgroundImage: `url(${movie.hero ?? movie.thumbnail})` }}
        role="img"
        aria-label={movie.title}
      />
      <div className={styles.vignette} />

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.pulse} />
          Now Streaming
        </div>

        <h1 className={styles.title}>{movie.title}</h1>

        <div className={styles.meta}>
          <span className={styles.rating}>★ {movie.rating}</span>
          <span className={styles.dot} />
          <span>{movie.year}</span>
          <span className={styles.dot} />
          <span>{movie.genre}</span>
          <span className={styles.dot} />
          <span>{movie.duration ?? '2h 14m'}</span>
        </div>

        <p className={styles.desc}>{movie.description}</p>

        <div className={styles.actions}>
          <button className={styles.btnPrimary} onClick={() => onPlay(movie)}>
            ▶ &nbsp;Play Now
          </button>
          <button className={styles.btnSecondary} onClick={() => onInfo(movie)}>
            ℹ &nbsp;More Info
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
