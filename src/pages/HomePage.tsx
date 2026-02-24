import React from 'react';
import Hero from '../components/Hero/Hero';
import ContentRow from '../components/ContentRow/ContentRow';
import Footer from '../components/Footer/Footer';
import { useApp } from '../../context/AppContext';
import { FEATURED_MOVIE, MOVIES, GENRES, getMoviesByGenre } from '../data/movies';

const HomePage: React.FC = () => {
  const { setSelectedMovie, setPlayingMovie } = useApp();

  return (
    <>
      <Hero
        movie={FEATURED_MOVIE}
        onInfo={setSelectedMovie}
        onPlay={setPlayingMovie}
      />

      {/* Top 10 row (highest rated) */}
      <ContentRow
        title="Top Rated"
        movies={[...MOVIES].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating)).slice(0, 8)}
      />

      {/* Per-genre rows */}
      {GENRES.map((genre) => (
        <ContentRow
          key={genre}
          title={genre}
          movies={getMoviesByGenre(genre)}
        />
      ))}

      <Footer />
    </>
  );
};

export default HomePage;