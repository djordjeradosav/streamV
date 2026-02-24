import React, { useState, useEffect } from 'react';
import { Movie } from '../../types';
import { useApp } from '../../context/AppContext';
import { useBodyLock } from '../../hooks/useBodyLock';
import styles from './Player.module.css';

const fmt = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, '0')}`;
};

const TOTAL = 7440; // 2h 04m in seconds

const Player: React.FC<{ movie: Movie }> = ({ movie }) => {
  const { setPlayingMovie } = useApp();
  const [elapsed, setElapsed] = useState(0);

  useBodyLock(true);

  // Fake playback ticker
  useEffect(() => {
    const t = setInterval(() => setElapsed((p) => Math.min(p + 1, TOTAL)), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPlayingMovie(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [setPlayingMovie]);

  const pct = (elapsed / TOTAL) * 100;

  return (
    <div className={styles.player}>
      <div
        className={styles.bg}
        style={{ backgroundImage: `url(${movie.hero ?? movie.thumbnail})` }}
      />
      <div className={styles.overlay}>
        <div className={styles.playIcon}>▶</div>
        <div className={styles.title}>{movie.title}</div>
        <div className={styles.subtitle}>
          Streaming simulation — no actual video content
        </div>

        <div className={styles.controls}>
          <div className={styles.progressWrap}>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className={styles.timeRow}>
              <span>{fmt(elapsed)}</span>
              <span>{fmt(TOTAL)}</span>
            </div>
          </div>

          <div className={styles.btnRow}>
            <button
              className={styles.closeBtn}
              onClick={() => setPlayingMovie(null)}
            >
              ✕ &nbsp;Exit Player
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
