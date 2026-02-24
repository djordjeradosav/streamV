import React, { useEffect } from 'react';
import { Movie } from '../../types';
import { useApp } from '../../context/AppContext';
import { useBodyLock } from '../../hooks/useBodyLock';
import styles from './MovieModal.module.css';

interface MovieModalProps {
  movie: Movie;
}

const MovieModal: React.FC<MovieModalProps> = ({ movie }) => {
  const { setSelectedMovie, setPlayingMovie, toggleWatchlist, isInWatchlist } =
    useApp();
  const inList = isInWatchlist(movie.id);

  useBodyLock(true);

  const handlePlay = () => {
    setPlayingMovie(movie);
    setSelectedMovie(null);
  };

  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) setSelectedMovie(null);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMovie(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [setSelectedMovie]);

  return (
    <div
      className={styles.backdrop}
      onClick={handleBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label={movie.title}
    >
      <div className={styles.modal}>
        {/* Hero image */}
        <div className={styles.heroWrap}>
          <img
            className={styles.heroImg}
            src={movie.hero ?? movie.thumbnail}
            alt={movie.title}
          />
          <div className={styles.heroGrad}>
            <h2 className={styles.heroTitle}>{movie.title}</h2>
          </div>
          <button
            className={styles.closeBtn}
            onClick={() => setSelectedMovie(null)}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className={styles.body}>
          {/* Meta */}
          <div className={styles.metaRow}>
            <span className={styles.ratingBadge}>★ {movie.rating}</span>
            <span className={styles.metaItem}>{movie.year}</span>
            <span className={styles.metaItem}>{movie.duration ?? '2h 14m'}</span>
            <span className={styles.genreTag}>{movie.genre}</span>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <button className={styles.btnPlay} onClick={handlePlay}>
              ▶ &nbsp;Play
            </button>
            <button
              className={styles.btnList}
              onClick={() => toggleWatchlist(movie.id)}
            >
              {inList ? '✓ In My List' : '+ Add to List'}
            </button>
          </div>

          {/* Description */}
          <p className={styles.description}>{movie.description}</p>

          {/* Details */}
          <div className={styles.details}>
            {movie.director && (
              <div className={styles.detailItem}>
                <h4>Director</h4>
                <p>{movie.director}</p>
              </div>
            )}
            {movie.cast && (
              <div className={styles.detailItem}>
                <h4>Cast</h4>
                <p>{movie.cast.join(', ')}</p>
              </div>
            )}
            <div className={styles.detailItem}>
              <h4>Audio</h4>
              <p>Dolby Atmos · 5.1 · Stereo</p>
            </div>
            <div className={styles.detailItem}>
              <h4>Format</h4>
              <p>4K Ultra HD · HDR10</p>
            </div>
            {movie.tags && movie.tags.length > 0 && (
              <div className={styles.detailItem} style={{ gridColumn: '1 / -1' }}>
                <h4>Tags</h4>
                <div className={styles.tags}>
                  {movie.tags.map((t) => (
                    <span key={t} className={styles.tag}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
