import React, { useState } from 'react';
import { MOVIES, GENRES } from '../../data/movies';
import MovieCard from '../../components/MovieCard/MovieCard';
import Footer from '../../components/Footer/Footer';
import styles from './BrowsePage.module.css';

const ALL = 'All';

const BrowsePage: React.FC = () => {
  const [activeGenre, setActiveGenre] = useState(ALL);

  const filtered =
    activeGenre === ALL ? MOVIES : MOVIES.filter((m) => m.genre === activeGenre);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.title}>Browse</div>
        <div className={styles.subtitle}>
          {filtered.length} title{filtered.length !== 1 ? 's' : ''} available
        </div>
      </div>

      {/* Genre chips */}
      <div className={styles.filters}>
        {[ALL, ...GENRES].map((g) => (
          <button
            key={g}
            className={`${styles.chip} ${activeGenre === g ? styles.active : ''}`}
            onClick={() => setActiveGenre(g)}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className={styles.grid}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>No titles found for this genre.</div>
        ) : (
          filtered.map((m) => <MovieCard key={m.id} movie={m} grid />)
        )}
      </div>

      <Footer />
    </div>
  );
};

export default BrowsePage;
