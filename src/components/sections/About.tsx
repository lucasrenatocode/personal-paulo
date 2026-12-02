import { about } from '../../data/content';
import { site } from '../../data/site';
import { Button } from '../ui/Button';
import { PhotoSlot } from '../ui/PhotoSlot';
import { Reveal } from '../ui/Reveal';
import shared from '../../styles/shared.module.css';
import styles from './About.module.css';

export function About() {
  const facts = about.facts.filter((fact) => fact.value);

  return (
    <section id="sobre" className={`${shared.section} ${styles.about}`} aria-labelledby="sobre-title">
      <div className={`${shared.wrap} ${styles.grid}`}>
        <Reveal className={styles.figure}>
          <div className={styles.frame} aria-hidden="true" />
          <PhotoSlot photo="about" art="rack" alt={about.photoAlt} className={styles.photo} />
          <span className={styles.initials} aria-hidden="true">
            PR
          </span>
        </Reveal>

        <div className={styles.text}>
          <Reveal>
            <p className={shared.eyebrow}>{about.eyebrow}</p>
            <h2 id="sobre-title" className={`${shared.heading} ${styles.title}`}>
              {about.title}
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className={`${shared.lead} ${styles.lead}`}>{about.lead}</p>
            {about.body && <p className={styles.body}>{about.body}</p>}
          </Reveal>

          {facts.length > 0 && (
            <Reveal as="dl" delay={160} className={styles.facts}>
              {facts.map((fact) => (
                <div key={fact.label} className={styles.fact}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </Reveal>
          )}

          <Reveal delay={220} className={styles.cta}>
            <Button href={site.instagram.url} variant="ghost" icon="instagram" external>
              {about.cta}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
