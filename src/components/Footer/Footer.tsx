import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => (
  <footer className={styles.footer}>
    <div className={styles.top}>
      <div>
        <div className={styles.logo}>
          STREAM<span>X</span>
        </div>
        <div className={styles.tagline}>Cinema without limits.</div>
      </div>

      <div className={styles.links}>
        <div className={styles.col}>
          <h4>Company</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Blog</li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4>Support</h4>
          <ul>
            <li>Help Center</li>
            <li>Contact Us</li>
            <li>Accessibility</li>
            <li>Legal</li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4>Explore</h4>
          <ul>
            <li>New Releases</li>
            <li>Top Rated</li>
            <li>Collections</li>
            <li>Originals</li>
          </ul>
        </div>
      </div>
    </div>

    <div className={styles.bottom}>
      <span className={styles.copy}>
        © {new Date().getFullYear()} StreamX. All rights reserved.
      </span>
      <div className={styles.badges}>
        <span className={styles.badge}>4K UHD</span>
        <span className={styles.badge}>Dolby Atmos</span>
        <span className={styles.badge}>HDR10</span>
      </div>
    </div>
  </footer>
);

export default Footer;
