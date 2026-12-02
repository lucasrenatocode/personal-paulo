import { cta } from '../../data/content';
import { defaultMessage, site, whatsappUrl } from '../../data/site';
import { Art } from '../ui/Art';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import shared from '../../styles/shared.module.css';
import styles from './CallToAction.module.css';

export function CallToAction() {
  return (
    <section id="contato" className={`${shared.section} ${styles.cta}`} aria-labelledby="contato-title">
      <div className={styles.art} aria-hidden="true">
        <Art variant="plates" bare />
      </div>

      <div className={shared.wrap}>
        <Reveal>
          <p className={shared.eyebrow}>Contato</p>
          <h2 id="contato-title" className={styles.title}>
            {cta.title}
          </h2>
        </Reveal>

        <Reveal delay={120} className={styles.footer}>
          <p className={styles.text}>{cta.text}</p>
          <div className={styles.actions}>
            <Button href={whatsappUrl(defaultMessage)} icon="whatsapp" external>
              {cta.button}
            </Button>
            <a
              className={styles.phone}
              href={whatsappUrl(defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.whatsapp.display}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
