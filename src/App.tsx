import { useApp } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import HomePage from '@/pages/HomePage';
import BrowsePage from '@/pages/BrowsePage';
import MyListPage from '@/pages/MyListPage';
import SearchPage from '@/pages/SearchPage';
import MoviePage from '@/pages/MoviePage';

function PageRenderer() {
  const { state } = useApp();

  switch (state.currentPage) {
    case 'home':    return <HomePage />;
    case 'browse':  return <BrowsePage />;
    case 'mylist':  return <MyListPage />;
    case 'search':  return <SearchPage />;
    case 'movie':   return <MoviePage />;
    default:        return <HomePage />;
  }
}

export default function App() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--text)' }}>
      <Navbar />
      <main>
        <PageRenderer />
      </main>
    </div>
  );
}
