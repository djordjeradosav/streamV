import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import styles from './LoginPage.module.css';

const LoginPage: React.FC = () => {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    login(email, email.split('@')[0]);
  };

  const handleGuest = () => login('guest@streamx.io', 'Guest');

  return (
    <div className={styles.screen}>
      <div className={styles.ambience} />
      <div className={styles.grid} />

      <div className={styles.card}>
        <div className={styles.logo}>
          STREAM<span>X</span>
        </div>
        <div className={styles.tagline}>Cinema without limits</div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={styles.input}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(''); }}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            autoComplete="email"
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            className={styles.input}
            placeholder="••••••••"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(''); }}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            autoComplete="current-password"
          />
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <button className={styles.submitBtn} onClick={handleSubmit}>
          SIGN IN
        </button>

        <div className={styles.divider}>
          <span>or</span>
        </div>

        <button className={styles.guestBtn} onClick={handleGuest}>
          Continue as Guest →
        </button>

        <div className={styles.footer}>
          New here?{' '}
          <button className={styles.footerLink} onClick={handleGuest}>
            Start free trial
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
