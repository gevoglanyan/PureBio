import React, { useEffect, useState } from 'react';
import logo from '../assets/logo.png';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a className={styles.logo} href="#hero">
        <img src={logo} alt="Pure Bio" />
        <div className={styles.brand}>
          <span className={styles.brandName}>Pure Bio</span>
          <span className={styles.brandSub}>by iAqua</span>
        </div>
      </a>

      <ul className={styles.links}>
        <li><a href="#benefits">Benefits</a></li>
        <li><a href="#how">How It Works</a></li>
        <li><a href="#products">Products</a></li>
        <li><a href="#dosing">Dosing</a></li>
        <li><a href="#faq">FAQ</a></li>
        <li><a href="#products" className={styles.cta}>Shop Now</a></li>
      </ul>
    </nav>
  );
}
