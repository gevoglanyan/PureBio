import React from 'react';
import styles from './StatsBar.module.css';

const STATS = [
  { num: '24hr',  label: 'Tank Cycle Time' },
  { num: '100%',  label: 'Non-Toxic Formula' },
  { num: '2-in-1', label: 'Salt & Freshwater' },
  { num: '3',     label: 'Sizes Available' },
];

export default function StatsBar() {
  return (
    <div className={styles.bar}>
      {STATS.map((s, i) => (
        <div key={i} className={styles.stat}>
          <span className={styles.num}>{s.num}</span>
          <span className={styles.label}>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
