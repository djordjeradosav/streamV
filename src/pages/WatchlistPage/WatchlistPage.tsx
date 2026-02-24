import React from 'react';
import { useApp } from '../../context/AppContext';
import { MOVIES } from '../../data/movies';
import MovieCard from '../../components/MovieCard/MovieCard';
import Footer from '../../components/Footer/Footer';
import styles from './WatchlistPage.module.css';

const WatchlistPage: React.FC = () => {
  const { watchlist, setPage } = useApp();
  const saved = MOVIES.filter((m) => watchlist.includes(m.id));

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.title}>My List</div>
        <div className={styles.subtitle}>
          {saved.length} title{saved.length !== 1 ? 's' : ''} saved
        </div>
      </div>

      {saved.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📽</div>
          <div className={styles.emptyTitle}>Your List is Empty</div>
          <p className={styles.emptyText}>
            Add movies from the home screen or browse page to keep them here for
            easy access.
          </p>
          <button className={styles.emptyBtn} onClick={() => setPage('browse')}>
            Browse Titles →
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {saved.map((m) => (
            <MovieCard key={m.id} movie={m} grid />
          ))}
        </div>
      )}

      <Footer />
    </div>
  );
};

export default WatchlistPage;
