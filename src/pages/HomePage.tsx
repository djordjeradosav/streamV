import { useState } from 'react';
import Hero from '@/components/Hero';
import CategoryRow from '@/components/CategoryRow';
import VideoPlayer from '@/components/VideoPlayer';
import Footer from '@/components/Footer';
import { CATEGORIES, getMoviesByIds } from '@/data/movies';
import { Movie } from '@/types';

export default function HomePage() {
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);

  return (
    <div>
      <Hero onPlay={setPlayingMovie} />

      <div style={{ marginTop: '-20px', position: 'relative', zIndex: 1 }}>
        {CATEGORIES.map((cat, i) => (
          <div
            key={cat.id}
            style={{
              animation: `fadeIn 0.5s ease both`,
              animationDelay: `${i * 0.08}s`,
            }}
          >
            <CategoryRow
              label={cat.label}
              movies={getMoviesByIds(cat.movieIds)}
              onPlay={setPlayingMovie}
            />
          </div>
        ))}
      </div>

      <Footer />

      {playingMovie && (
        <VideoPlayer movie={playingMovie} onClose={() => setPlayingMovie(null)} />
      )}
    </div>
  );
}
