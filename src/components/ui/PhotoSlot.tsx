import { getPhoto } from '../../data/photos';
import { Art, type ArtVariant } from './Art';
import styles from './PhotoSlot.module.css';

type Props = {
  /** Chave da foto em src/assets/photos (ex.: "hero", "gallery-1"). */
  photo?: string;
  alt: string;
  art: ArtVariant;
  priority?: boolean;
  /** Arte sem fundo próprio (usada no hero). */
  bare?: boolean;
  className?: string;
};

/**
 * Mostra a foto real quando existe; caso contrário, a arte vetorial padrão.
 * O contêiner define o tamanho, então não há deslocamento de layout.
 */
export function PhotoSlot({ photo, alt, art, priority = false, bare = false, className }: Props) {
  const src = photo ? getPhoto(photo) : undefined;

  return (
    <div className={[styles.slot, className].filter(Boolean).join(' ')}>
      {src ? (
        <img
          className={styles.img}
          src={src}
          alt={alt}
          data-media
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
        />
      ) : (
        <Art variant={art} bare={bare} />
      )}
    </div>
  );
}
