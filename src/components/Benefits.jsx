import React from 'react';
import { useFadeUp } from '../hooks/useFadeUp';
import styles from './Benefits.module.css';

const BENEFITS = [
  { num: '01', icon: '⚡', title: 'Instantly Cycles Aquariums', desc: 'Introduces live nitrifying bacteria that establish a complete nitrogen cycle within hours — not weeks. Your tank is ready for fish the same day.' },
  { num: '02', icon: '🐟', title: 'Reduces Fish Loss', desc: 'Rapidly neutralizes toxic ammonia spikes that are the #1 cause of new fish death. Keep your livestock safe from the very first hour.' },
  { num: '03', icon: '⚗️', title: 'Lowers Ammonia & Nitrite', desc: 'Continuously converts ammonia → nitrite → nitrate through active biological digestion. Keeps water parameters in the safe zone at all times.' },
  { num: '04', icon: '🌊', title: 'Salt & Freshwater Safe', desc: '100% non-toxic formula works across all aquarium environments — reef tanks, planted tanks, cichlid setups, and everything in between.' },
  { num: '05', icon: '🔬', title: 'Stabilizes Your Tank', desc: 'Buffers against sudden parameter swings caused by feeding, water changes, and routine maintenance — providing long-term biological stability.' },
  { num: '06', icon: '📉', title: 'Reduces Long-Term Nitrates', desc: 'Digests organic waste at the source, eliminating the raw material that fuels chronic nitrate buildup and algae overgrowth over time.' },
];

export default function Benefits() {
  const ref = useFadeUp();

  return (
    <section id="benefits" className={styles.section} ref={ref}>
      <div className="section-wrapper">
        <div className="section-label fade-up">Key Benefits</div>
        <h2 className="section-title fade-up">Why <span>Pure Bio</span> Works</h2>
        <p className="section-sub fade-up">
          A living bacterial formula engineered to establish, protect, and maintain
          the perfect biological balance in any aquarium ecosystem.
        </p>

        <div className={styles.grid}>
          {BENEFITS.map((b, i) => (
            <div
              key={b.num}
              className={`${styles.card} fade-up`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className={styles.num}>{b.num}</span>
              <div className={styles.icon}>{b.icon}</div>
              <div className={styles.title}>{b.title}</div>
              <div className={styles.desc}>{b.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
