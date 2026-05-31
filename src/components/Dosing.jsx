import React from 'react';
import { useFadeUp } from '../hooks/useFadeUp';
import styles from './Dosing.module.css';

export default function Dosing() {
  const ref = useFadeUp();

  return (
    <div id="dosing" className={styles.section} ref={ref}>
      <div className={styles.inner}>

        <div className={styles.cards}>
          <div className={`${styles.dCard} ${styles.new} fade-up`}>
            <div className={styles.dIcon}>🆕</div>
            <div>
              <div className={styles.dLabel}>New System Dose</div>
              <div className={styles.dValue}>4 fl oz · ½ cup</div>
              <div className={styles.dPer}>per 10 gallons (38 L)</div>
            </div>
          </div>
          <div className={`${styles.dCard} fade-up`} style={{ transitionDelay: '0.1s' }}>
            <div className={styles.dIcon}>♻️</div>
            <div>
              <div className={styles.dLabel}>Established System</div>
              <div className={styles.dValue}>1 fl oz · ⅛ cup</div>
              <div className={styles.dPer}>per 10 gallons (38 L)</div>
            </div>
          </div>
        </div>

        <div className={`${styles.text} fade-up`} style={{ transitionDelay: '0.2s' }}>
          <div className="section-label">Dosing Guide</div>
          <h2 className={styles.heading}>
            <span>Simple.</span><br />Effective.
          </h2>
          <p className={styles.body}>
            Pure Bio is designed for ease of use. Whether you're cycling a brand new tank
            or maintaining an established system, our dosing guide makes it effortless
            to keep your aquarium in perfect balance.
          </p>
          <div className={styles.note}>
            <span>💡</span>
            <p>
              For best results, dose directly into a high-flow area of your tank or sump.
              Repeat weekly for established systems, or after any significant water change
              or filter cleaning.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
