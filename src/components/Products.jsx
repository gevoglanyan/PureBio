import React from 'react';
import { useFadeUp } from '../hooks/useFadeUp';
import card8 from '../assets/card-8oz.png';
import card16 from '../assets/card-16oz.png';
import cardGal from '../assets/card-gallon.png';
import styles from './Products.module.css';

const PRODUCTS = [
  { img: card8,   name: 'Pure Bio', size: '8 FL OZ',  tier: 'Starter Series',      price: '$14.99' },
  { img: card16,  name: 'Pure Bio', size: '16 FL OZ', tier: 'Value Series',        price: '$24.99' },
  { img: cardGal, name: 'Pure Bio', size: '1 GALLON', tier: 'Professional Series', price: '$79.99' },
];

export default function Products() {
  const ref = useFadeUp();

  return (
    <section id="products" className={styles.section} ref={ref}>
      <div className="section-wrapper" style={{ paddingTop: 0 }}>
        <div className="section-label fade-up">Shop</div>
        <h2 className="section-title fade-up">Choose Your <span>Size</span></h2>
        <p className="section-sub fade-up">
          Three sizes to fit every aquarium — from nano tanks to professional installations.
        </p>

        <div className={styles.grid}>
          {PRODUCTS.map((p, i) => (
            <div
              key={p.size}
              className={`${styles.card} fade-up`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <img className={styles.img} src={p.img} alt={`${p.name} ${p.size}`} />
              <div className={styles.info}>
                <div className={styles.name}>{p.name}</div>
                <div className={styles.size}>{p.size} · {p.tier}</div>
                <div className={styles.price}>
                  {p.price} <span>/ bottle</span>
                </div>
                <button className={`${styles.buyBtn} btn-primary`}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
