import React, { useState } from 'react';
import { useFadeUp } from '../hooks/useFadeUp';
import styles from './FAQ.module.css';

const FAQS = [
  { q: 'Is Pure Bio safe for fish, coral, and plants?', a: 'Absolutely. Pure Bio uses 100% non-toxic live bacterial cultures that are completely safe for all aquarium inhabitants including sensitive corals, planted tank flora, and invertebrates.' },
  { q: 'How quickly will I see results?', a: 'Most hobbyists see measurable reductions in ammonia and nitrite within 24–48 hours. Full biological cycling of a new tank typically completes within 24 hours with a proper initial dose.' },
  { q: 'Can I use it with my existing filter bacteria?', a: 'Yes. Pure Bio complements and enhances existing beneficial bacteria colonies. It will never compete with or harm established biological filtration — it only adds to it.' },
  { q: 'Does it work in saltwater reef tanks?', a: 'Pure Bio is formulated to work in both freshwater and saltwater environments, including sensitive reef systems. It\'s reef-safe and will not affect pH, salinity, or coral growth.' },
  { q: 'How should I store Pure Bio?', a: 'Store in a cool, dry place away from direct sunlight. Refrigeration after opening extends shelf life. Do not freeze. Best used within 12 months of purchase.' },
  { q: 'How often should I dose for maintenance?', a: 'For established systems, dose once per week or after any water change, filter cleaning, or medication treatment. Regular dosing ensures your biological filtration stays robust and resilient.' },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`${styles.item} ${open ? styles.open : ''}`} onClick={() => setOpen(!open)}>
      <div className={styles.q}>
        {q}
        <span className={styles.toggle}>{open ? '−' : '+'}</span>
      </div>
      {open && <div className={styles.a}>{a}</div>}
    </div>
  );
}

export default function FAQ() {
  const ref = useFadeUp();

  return (
    <section id="faq" ref={ref}>
      <div className="section-wrapper">
        <div className="section-label fade-up">FAQ</div>
        <h2 className="section-title fade-up">Common <span>Questions</span></h2>
        <p className="section-sub fade-up">Everything you need to know about Pure Bio and biological supplementation.</p>

        <div className={styles.grid}>
          {FAQS.map((f, i) => (
            <div
              key={i}
              className="fade-up"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <FAQItem q={f.q} a={f.a} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
