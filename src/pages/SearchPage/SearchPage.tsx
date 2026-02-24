import React from 'react';
import { useApp } from '../../context/AppContext';
import { searchMovies } from '../../data/movies';
import MovieCard from '../../components/MovieCard/MovieCard';
import styles from './SearchPage.module.css';

const SearchPage: React.FC = () => {
  const { searchQuery } = useApp();
  const results = searchMovies(searchQuery);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.resultText}>
          {searchQuery
            ? <>Results for: <span>"{searchQuery}"</span></>
            : 'Search'}
        </div>
      </div>

      <div className={styles.grid}>
        {results.length === 0 ? (
          <div className={styles.empty}>
            No titles found matching "{searchQuery}". Try a different search.
          </div>
        ) : (
          results.map((m) => <MovieCard key={m.id} movie={m} grid />)
        )}
      </div>
    </div>
  );
};

export default SearchPage;
