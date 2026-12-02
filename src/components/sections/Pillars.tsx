import { pillars } from '../../data/content';
import { Reveal } from '../ui/Reveal';
import shared from '../../styles/shared.module.css';
import styles from './Pillars.module.css';

/** Faixa de transição entre a primeira dobra e o restante da página. */
export function Pillars() {
  return (
    <section className={styles.strip} aria-label="Pilares do treino">
      <div className={shared.wrap}>
        <ul className={styles.list}>
          {pillars.map((pillar, index) => (
            <Reveal as="li" key={pillar.label} delay={index * 90} className={styles.item}>
              <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
              <h2 className={styles.label}>{pillar.label}</h2>
              <p className={styles.text}>{pillar.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
