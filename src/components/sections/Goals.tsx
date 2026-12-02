import { goals, goalsSection } from '../../data/content';
import { whatsappUrl } from '../../data/site';
import { ArrowDiagonalIcon } from '../ui/Icons';
import { PhotoSlot } from '../ui/PhotoSlot';
import { Reveal } from '../ui/Reveal';
import shared from '../../styles/shared.module.css';
import styles from './Goals.module.css';

export function Goals() {
  return (
    <section id="objetivos" className={`${shared.section} ${styles.goals}`} aria-labelledby="objetivos-title">
      <div className={shared.wrap}>
        <Reveal className={styles.head}>
          <p className={shared.eyebrow}>{goalsSection.eyebrow}</p>
          <h2 id="objetivos-title" className={shared.heading}>
            {goalsSection.title}
          </h2>
        </Reveal>

        <ul className={styles.grid}>
          {goals.map((goal, index) => (
            <Reveal
              as="li"
              key={goal.id}
              delay={index * 80}
              className={`${styles.cell} ${styles[goal.id]}`}
            >
              <article className={`${styles.card} hover-zoom`}>
                <PhotoSlot
                  photo={goal.photo}
                  art={goal.art}
                  alt={`Treino focado em ${goal.title.toLowerCase()}`}
                  className={styles.media}
                />
                <div className={styles.scrim} aria-hidden="true" />
                <div className={styles.body}>
                  <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
                  <h3 className={styles.title}>{goal.title}</h3>
                  <p className={styles.text}>{goal.text}</p>
                  <a
                    className={styles.link}
                    href={whatsappUrl(goal.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {goalsSection.cta}
                    <ArrowDiagonalIcon width={18} height={18} />
                    <span className="visually-hidden">: {goal.title}</span>
                  </a>
                </div>
                <span className={styles.bar} aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </ul>

        <p className={styles.note}>{goalsSection.note}</p>
      </div>
    </section>
  );
}
