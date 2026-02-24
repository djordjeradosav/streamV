import React from 'react';
import { Movie } from '../../types';
import { useApp } from '../../context/AppContext';
import styles from './MovieCard.module.css';

interface MovieCardProps {
  movie: Movie;
  grid?: boolean;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, grid = false }) => {
  const { setSelectedMovie, toggleWatchlist, isInWatchlist } = useApp();
  const inList = isInWatchlist(movie.id);

  const handleWatchlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWatchlist(movie.id);
  };

  return (
    <div
      className={`${styles.card} ${grid ? styles.gridCard : ''}`}
      onClick={() => setSelectedMovie(movie)}
      role="button"
      tabIndex={0}
      aria-label={`View ${movie.title}`}
      onKeyDown={(e) => e.key === 'Enter' && setSelectedMovie(movie)}
    >
      <img
        className={styles.img}
        src={movie.thumbnail}
        alt={movie.title}
        loading="lazy"
      />

      <div className={styles.overlay}>
        <div className={styles.title}>{movie.title}</div>
        <div className={styles.metaRow}>
          <span className={styles.ratingBadge}>★ {movie.rating}</span>
          <span>{movie.year}</span>
          <span>{movie.genre}</span>
        </div>
      </div>

      {/* Centered play button */}
      <div className={styles.playOverlay}>
        <div className={styles.playCircle}>▶</div>
      </div>

      {/* Top-right actions */}
      <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
        <button
          className={`${styles.iconBtn} ${inList ? styles.inList : ''}`}
          onClick={handleWatchlist}
          title={inList ? 'Remove from list' : 'Add to My List'}
          aria-label={inList ? 'Remove from list' : 'Add to My List'}
        >
          {inList ? '✓' : '+'}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
