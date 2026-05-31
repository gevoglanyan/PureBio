import React, { useEffect, useRef } from 'react';
import logo from '../assets/logo.png';
import styles from './Hero.module.css';

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      ref.current?.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
    }, 100);
  }, []);

  return (
    <section id="hero" className={styles.hero} ref={ref}>
      <div className={styles.ring} />
      <div className={`${styles.ring} ${styles.ring2}`} />
      <div className={`${styles.ring} ${styles.ring3}`} />

      <div className={styles.content}>
        <div className={`${styles.left} fade-up`}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            iAqua Biological Supplement
          </div>

          <h1 className={styles.h1}>
            <span className={styles.line1}>Pure</span>
            <span className={styles.line2}>Bio</span>
          </h1>

          <p className={styles.sub}>
            The most advanced biological supplement for aquariums. Instantly cycles your tank,
            eliminates ammonia spikes, and keeps your fish thriving — from day one.
          </p>

          <div className={styles.badges}>
            {['✓ Instant Cycle', '✓ Non-Toxic', '✓ Salt & Fresh', '✓ Nitrate ↓'].map(b => (
              <span key={b} className={styles.badge}>{b}</span>
            ))}
          </div>

          <div className={styles.btns}>
            <a href="#products" className="btn-primary">Shop Pure Bio</a>
            <a href="#how" className="btn-secondary">How It Works</a>
          </div>
        </div>

        <div className={`${styles.right} fade-up`} style={{ transitionDelay: '0.2s' }}>
          <img className={styles.logo} src={logo} alt="Pure Bio" />
        </div>
      </div>
    </section>
  );
}
