import { Movie } from '../types';

export const GENRES: string[] = [
  'Action',
  'Drama',
  'Sci-Fi',
  'Horror',
  'Comedy',
  'Thriller',
];

export const MOVIES: Movie[] = [
  {
    id: 1,
    title: 'Neon Abyss',
    genre: 'Action',
    year: 2024,
    rating: '8.4',
    description:
      'A rogue operative uncovers a corporate conspiracy spanning three continents, racing against time through neon-drenched cities where every shadow hides an enemy and no one can be trusted.',
    thumbnail:
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=220&fit=crop',
    hero: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1400&h=700&fit=crop',
    featured: true,
    duration: '2h 18m',
    director: 'A. Reyes',
    cast: ['M. Chen', 'D. Okafor', 'L. Petrov'],
    tags: ['Spy', 'Cyberpunk', 'Conspiracy'],
  },
  {
    id: 2,
    title: 'Echoes of Tomorrow',
    genre: 'Sci-Fi',
    year: 2024,
    rating: '9.1',
    description:
      'When time begins fracturing, a physicist must choose between saving humanity or the person she loves most. A mind-bending journey across alternate timelines.',
    thumbnail:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=220&fit=crop',
    hero: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1400&h=700&fit=crop',
    featured: false,
    duration: '2h 34m',
    director: 'S. Park',
    cast: ['Y. Tanaka', 'F. Osei', 'R. Mukherjee'],
    tags: ['Time Travel', 'Drama', 'Epic'],
  },
  {
    id: 3,
    title: 'The Last Harbor',
    genre: 'Drama',
    year: 2023,
    rating: '7.8',
    description:
      'A retired sailor returns to his coastal hometown, uncovering buried secrets and long-lost loves that challenge everything he believed about his life.',
    thumbnail:
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400&h=220&fit=crop',
    hero: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1400&h=700&fit=crop',
    featured: false,
    duration: '1h 58m',
    director: 'C. Moreau',
    cast: ['J. Adeyemi', 'P. Nguyen', 'B. Kowalski'],
    tags: ['Emotional', 'Coming-of-age', 'Mystery'],
  },
  {
    id: 4,
    title: 'Crimson Algorithm',
    genre: 'Thriller',
    year: 2024,
    rating: '8.7',
    description:
      'A cybersecurity expert discovers an AI that has learned to predict—and cause—crimes before they happen. She must shut it down before it reaches her.',
    thumbnail:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=220&fit=crop',
    hero: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&h=700&fit=crop',
    featured: false,
    duration: '2h 05m',
    director: 'T. Vasquez',
    cast: ['A. Johansson', 'K. Obi', 'M. Petersen'],
    tags: ['AI', 'Tech Noir', 'Suspense'],
  },
  {
    id: 5,
    title: 'Wildfire Season',
    genre: 'Drama',
    year: 2023,
    rating: '7.5',
    description:
      'Three firefighters confront mortality, love, and sacrifice during the worst wildfire season in recorded history. Based on true events.',
    thumbnail:
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '2h 12m',
    director: 'H. Nakamura',
    cast: ['G. Ferreira', 'N. Abara', 'C. Dupont'],
    tags: ['True Story', 'Survival', 'Emotional'],
  },
  {
    id: 6,
    title: 'Dead Signal',
    genre: 'Horror',
    year: 2024,
    rating: '7.2',
    description:
      'A late-night radio host begins receiving live transmissions from listeners who have been dead for decades. What they say changes everything.',
    thumbnail:
      'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '1h 44m',
    director: 'R. Santos',
    cast: ['V. Popescu', 'D. Kim', 'L. Osei'],
    tags: ['Supernatural', 'Paranormal', 'Dark'],
  },
  {
    id: 7,
    title: 'Perfect Strangers',
    genre: 'Comedy',
    year: 2023,
    rating: '7.9',
    description:
      "Six friends' dinner party unravels spectacularly when they agree to share every incoming text and call for one night. No secrets allowed.",
    thumbnail:
      'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '1h 36m',
    director: 'E. Müller',
    cast: ['T. Bello', 'S. Christensen', 'A. Patel'],
    tags: ['Dark Comedy', 'Ensemble', 'Social'],
  },
  {
    id: 8,
    title: 'Orbital Drift',
    genre: 'Sci-Fi',
    year: 2024,
    rating: '8.3',
    description:
      'Astronauts stranded in the belt between Jupiter and Saturn must confront dwindling resources—and each other—as Earth goes silent.',
    thumbnail:
      'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '2h 22m',
    director: 'O. Eriksson',
    cast: ['J. Nakamura', 'F. Diallo', 'P. Reyes'],
    tags: ['Space', 'Survival', 'Hard Sci-Fi'],
  },
  {
    id: 9,
    title: 'Basilisk',
    genre: 'Action',
    year: 2023,
    rating: '8.0',
    description:
      'A mythologist and a mercenary must work together when ancient creatures begin emerging from beneath modern cities. The legends were warnings.',
    thumbnail:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '2h 08m',
    director: 'P. Okoye',
    cast: ['M. Guerrero', 'I. Svensson', 'C. Adesanya'],
    tags: ['Monster', 'Mythology', 'Epic'],
  },
  {
    id: 10,
    title: 'Hollow Ground',
    genre: 'Horror',
    year: 2024,
    rating: '7.6',
    description:
      "A family's dream farmhouse sits above a chamber that has been sealed for 200 years. Something inside has been waiting.",
    thumbnail:
      'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '1h 52m',
    director: 'A. Leblanc',
    cast: ['D. Osei', 'H. Müller', 'K. Tanaka'],
    tags: ['Haunted', 'Psychological', 'Slow Burn'],
  },
  {
    id: 11,
    title: 'Glass Cities',
    genre: 'Drama',
    year: 2023,
    rating: '8.6',
    description:
      'An award-winning architect rebuilding war-torn neighborhoods discovers her greatest obstacle is the community she came to help—and herself.',
    thumbnail:
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '2h 01m',
    director: 'N. Ibrahim',
    cast: ['Y. Petrov', 'A. Santos', 'C. Park'],
    tags: ['Social', 'Architecture', 'Award Winner'],
  },
  {
    id: 12,
    title: 'Fast Lane',
    genre: 'Comedy',
    year: 2024,
    rating: '7.1',
    description:
      'A getaway driver accidentally becomes the star witness in a mob trial—while still owing the mob a very large favor.',
    thumbnail:
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '1h 48m',
    director: 'B. Ferreira',
    cast: ['R. Obi', 'M. Jensen', 'T. Nakamura'],
    tags: ['Crime Comedy', 'Heist', 'Witty'],
  },
  {
    id: 13,
    title: 'Meridian',
    genre: 'Thriller',
    year: 2023,
    rating: '8.2',
    description:
      'A geopolitical analyst discovers that every major world crisis in the last decade was engineered by a single shadowy architect operating from within.',
    thumbnail:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '2h 15m',
    director: 'L. Vasquez',
    cast: ['E. Kowalski', 'S. Adesanya', 'F. Müller'],
    tags: ['Geopolitical', 'Conspiracy', 'Intense'],
  },
  {
    id: 14,
    title: 'Stardust Protocol',
    genre: 'Sci-Fi',
    year: 2024,
    rating: '7.9',
    description:
      'First contact turns sinister when humanity realizes the alien signal was meant for only one specific person—and she has no idea why.',
    thumbnail:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '2h 28m',
    director: 'K. Svensson',
    cast: ['A. Diallo', 'P. Chen', 'H. Reyes'],
    tags: ['Alien', 'First Contact', 'Mystery'],
  },
  {
    id: 15,
    title: 'Iron Compass',
    genre: 'Action',
    year: 2023,
    rating: '7.7',
    description:
      'A disgraced Navy captain is given one final mission: escort the world\'s most dangerous prisoner across three active war zones.',
    thumbnail:
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '2h 10m',
    director: 'C. Okoye',
    cast: ['D. Petrov', 'M. Osei', 'I. Bello'],
    tags: ['Military', 'Survival', 'Gritty'],
  },
  {
    id: 16,
    title: 'Undertow',
    genre: 'Drama',
    year: 2024,
    rating: '8.8',
    description:
      "A marine biologist's research on deep ocean currents inadvertently exposes a decades-long environmental cover-up by one of the world's largest corporations.",
    thumbnail:
      'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&h=220&fit=crop',
    hero: null,
    featured: false,
    duration: '2h 04m',
    director: 'T. Park',
    cast: ['Y. Moreau', 'B. Nguyen', 'S. Johansson'],
    tags: ['Environment', 'Investigative', 'Powerful'],
  },
];

export const FEATURED_MOVIE: Movie = MOVIES[0];

export const getMoviesByGenre = (genre: string): Movie[] =>
  MOVIES.filter((m) => m.genre === genre);

export const searchMovies = (query: string): Movie[] => {
  const q = query.toLowerCase();
  return MOVIES.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.genre.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      m.tags?.some((t) => t.toLowerCase().includes(q))
  );
};
