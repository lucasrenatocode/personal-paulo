import { gallery, gallerySection } from '../../data/content';
import { site } from '../../data/site';
import { Button } from '../ui/Button';
import { PhotoSlot } from '../ui/PhotoSlot';
import { Reveal } from '../ui/Reveal';
import shared from '../../styles/shared.module.css';
import styles from './Gallery.module.css';

export function Gallery() {
  return (
    <section id="galeria" className={`${shared.section} ${styles.gallery}`} aria-labelledby="galeria-title">
      <div className={shared.wrap}>
        <div className={styles.head}>
          <Reveal>
            <p className={shared.eyebrow}>{gallerySection.eyebrow}</p>
            <h2 id="galeria-title" className={shared.heading}>
              {gallerySection.title}
            </h2>
          </Reveal>
          <Reveal delay={100} className={styles.aside}>
            <p className={shared.lead}>{gallerySection.text}</p>
            <Button href={site.instagram.url} variant="ghost" icon="instagram" external>
              {gallerySection.cta}
            </Button>
          </Reveal>
        </div>

        <ul className={styles.mosaic}>
          {gallery.map((item, index) => (
            <Reveal
              as="li"
              key={item.id}
              delay={(index % 3) * 90}
              className={`${styles.tile} ${styles[`t${index + 1}`]} hover-zoom`}
            >
              <PhotoSlot photo={item.photo} art={item.art} alt={item.alt} className={styles.media} />
              <span className={styles.badge} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
