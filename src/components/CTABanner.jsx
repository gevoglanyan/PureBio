import React from 'react';
import { useFadeUp } from '../hooks/useFadeUp';
import styles from './CTABanner.module.css';

export default function CTABanner() {
  const ref = useFadeUp();

  return (
    <div id="cta" className={styles.section} ref={ref}>
      <div className={`${styles.inner} fade-up`}>
        <div className="section-label" style={{ justifyContent: 'center', margin: 0 }}>
          Ready to Transform Your Tank?
        </div>
        <h2 className={styles.heading}>
          Your Fish Deserve<br /><span>Pure Bio</span>
        </h2>
        <p className={styles.sub}>
          Join thousands of aquarists who trust Pure Bio to keep their aquariums
          healthy, balanced, and thriving. Available in 3 sizes for every setup.
        </p>
        <div className={styles.btns}>
          <a href="#products" className="btn-primary">Shop All Sizes</a>
          <a href="#how" className="btn-secondary">Learn More</a>
        </div>
      </div>
    </div>
  );
}
