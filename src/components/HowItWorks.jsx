import React from 'react';
import { useFadeUp } from '../hooks/useFadeUp';
import styles from './HowItWorks.module.css';

const STEPS = [
  { num: '1', title: 'Dose Your Tank', desc: 'Add Pure Bio directly to your aquarium water. No dilution required. Live bacteria are immediately active on contact.' },
  { num: '2', title: 'Bacteria Colonize', desc: 'Nitrifying bacteria rapidly colonize filter media and substrate, establishing biological filtration throughout your system.' },
  { num: '3', title: 'Cycle Completes', desc: 'The nitrogen cycle is established within 24 hours. Ammonia and nitrite levels drop to safe, undetectable levels.' },
  { num: '4', title: 'Ongoing Protection', desc: 'Regular dosing maintains a thriving bacterial colony that continuously processes waste and keeps water crystal clear.' },
];

export default function HowItWorks() {
  const ref = useFadeUp();

  return (
    <section id="how" className={styles.section} ref={ref}>
      <div className="section-wrapper" style={{ paddingTop: 0 }}>
        <div className="section-label fade-up">Process</div>
        <h2 className="section-title fade-up">How It <span>Works</span></h2>
        <p className="section-sub fade-up">
          Pure Bio's live bacteria get to work the moment they hit your water.
          Here's what happens inside your tank.
        </p>

        <div className={styles.steps}>
          <div className={styles.connector} />
          {STEPS.map((s, i) => (
            <div
              key={s.num}
              className={`${styles.step} fade-up`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className={styles.stepNum}>{s.num}</div>
              <div className={styles.stepTitle}>{s.title}</div>
              <div className={styles.stepDesc}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
