import React from 'react';
import { useApp } from '../../context/AppContext';
import { useScrolled } from '../../hooks/useScrolled';
import { Page } from '../../types';
import styles from './Navbar.module.css';

const NAV_ITEMS: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Browse', page: 'browse' },
  { label: 'My List', page: 'watchlist' },
];

const Navbar: React.FC = () => {
  const { page, setPage, searchQuery, setSearchQuery, user, logout, watchlist } = useApp();
  const scrolled = useScrolled(40);

  const initial = user?.name?.[0]?.toUpperCase() ?? 'G';

  return (
    <>
      <div className={styles.gradient} />
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        {/* Left */}
        <div className={styles.left}>
          <div className={styles.logo} onClick={() => setPage('home')}>
            STREAM<span>X</span>
          </div>
          <ul className={styles.navLinks}>
            {NAV_ITEMS.map(({ label, page: p }) => (
              <li
                key={p}
                className={page === p ? styles.active : ''}
                onClick={() => setPage(p)}
              >
                {label}
                {p === 'watchlist' && watchlist.length > 0
                  ? ` (${watchlist.length})`
                  : ''}
              </li>
            ))}
          </ul>
        </div>

        {/* Right */}
        <div className={styles.right}>
          <div className={styles.searchBar}>
            <span className={styles.searchIcon}>⌕</span>
            <input
              className={styles.searchInput}
              placeholder="Search titles, genres…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search"
            />
          </div>
          <button
            className={styles.iconBtn}
            aria-label="Notifications"
            title="Notifications"
          >
            🔔
          </button>
          <div
            className={styles.avatar}
            title={`Signed in as ${user?.name}`}
            onClick={logout}
          >
            {initial}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
