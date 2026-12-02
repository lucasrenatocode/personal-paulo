import type { CSSProperties } from 'react';
import { hero } from '../../data/content';
import { getPhoto } from '../../data/photos';
import { defaultMessage, site, whatsappUrl } from '../../data/site';
import { Button } from '../ui/Button';
import { PhotoSlot } from '../ui/PhotoSlot';
import styles from './Hero.module.css';

export function Hero() {
  const hasPhoto = Boolean(getPhoto('hero'));

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className={hasPhoto ? styles.mediaFull : styles.mediaArt}>
        <PhotoSlot
          photo="hero"
          art="plates"
          alt="Treino de musculação com acompanhamento de personal trainer"
          priority
          bare
          className={styles.slot}
        />
        {hasPhoto && <div className={styles.shade} />}
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>{hero.eyebrow}</p>

        <h1 id="hero-title" className={styles.title} aria-label={hero.lines.join(' ')}>
          {hero.lines.map((line, index) => (
            <span key={line} className={styles.mask} aria-hidden="true">
              <span
                className={[styles.line, index === hero.lines.length - 1 ? styles.accent : ''].join(' ')}
                style={{ '--i': index } as CSSProperties}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <p className={styles.subtitle}>{hero.subtitle}</p>

        <div className={styles.actions}>
          <Button href={whatsappUrl(defaultMessage)} external>
            {hero.cta}
          </Button>
          <a
            className={styles.handle}
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.instagram.handle}
          </a>
        </div>
      </div>

      <a href="#sobre" className={styles.scroll} aria-label={hero.scroll}>
        <span className={styles.scrollLine} aria-hidden="true" />
        <span className={styles.scrollText}>Role</span>
      </a>
    </section>
  );
}
