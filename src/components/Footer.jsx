import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <div className={styles.brand}>Pure Bio</div>
        <div className={styles.sub}>by iAqua · Biological Supplement</div>
      </div>
      <ul className={styles.links}>
        <li><a href="#benefits">Benefits</a></li>
        <li><a href="#products">Shop</a></li>
        <li><a href="#dosing">Dosing</a></li>
        <li><a href="#faq">FAQ</a></li>
      </ul>
      <div className={styles.copy}>© 2025 iAqua. All rights reserved.</div>
    </footer>
  );
}
