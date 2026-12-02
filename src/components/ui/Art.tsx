import { useId } from 'react';
import styles from './Art.module.css';

export type ArtVariant = 'plates' | 'bar' | 'rack' | 'slash' | 'pulse' | 'grid';

type Props = { variant: ArtVariant; /** Sem fundo próprio, para compor sobre a página. */ bare?: boolean };

/**
 * Arte vetorial própria, usada enquanto não há foto real no espaço.
 * Traços finos em grafite com um único detalhe em laranja.
 */
export function Art({ variant, bare = false }: Props) {
  const patternId = useId();

  return (
    <svg
      className={styles.art}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      data-media
    >
      {!bare && <rect width="400" height="500" className={styles.base} />}

      {variant === 'plates' && (
        <g>
          <circle cx="290" cy="250" r="250" className={bare ? styles.lineB : styles.fillA} />
          <circle cx="290" cy="250" r="210" className={styles.lineA} />
          <circle cx="290" cy="250" r="170" className={styles.lineB} />
          <circle cx="290" cy="250" r="130" className={styles.lineA} />
          <circle cx="290" cy="250" r="90" className={styles.lineB} />
          <circle cx="290" cy="250" r="42" className={styles.hub} />
          <circle cx="290" cy="250" r="190" className={styles.arc} transform="rotate(-35 290 250)" />
          <circle cx="290" cy="250" r="9" className={styles.dot} />
        </g>
      )}

      {variant === 'bar' && (
        <g>
          <line x1="0" y1="400" x2="400" y2="400" className={styles.lineA} />
          <line x1="-10" y1="250" x2="410" y2="250" className={styles.barLine} />
          <rect x="70" y="135" width="18" height="230" rx="3" className={styles.plateAccent} />
          <rect x="92" y="155" width="18" height="190" rx="3" className={styles.plate} />
          <rect x="114" y="175" width="18" height="150" rx="3" className={styles.plate} />
          <rect x="134" y="238" width="10" height="24" rx="2" className={styles.plate} />
          <rect x="312" y="135" width="18" height="230" rx="3" className={styles.plateAccent} />
          <rect x="290" y="155" width="18" height="190" rx="3" className={styles.plate} />
          <rect x="268" y="175" width="18" height="150" rx="3" className={styles.plate} />
          <rect x="256" y="238" width="10" height="24" rx="2" className={styles.plate} />
        </g>
      )}

      {variant === 'rack' && (
        <g>
          <rect x="108" y="-4" width="18" height="508" className={styles.plate} />
          <rect x="274" y="-4" width="18" height="508" className={styles.plate} />
          {Array.from({ length: 18 }, (_, i) => (
            <g key={i}>
              <circle cx="117" cy={14 + i * 28} r="2.6" className={styles.hole} />
              <circle cx="283" cy={14 + i * 28} r="2.6" className={styles.hole} />
            </g>
          ))}
          <line x1="56" y1="208" x2="344" y2="208" className={styles.barAccent} />
          <rect x="40" y="176" width="12" height="64" rx="2" className={styles.plate} />
          <rect x="348" y="176" width="12" height="64" rx="2" className={styles.plate} />
          <line x1="0" y1="430" x2="400" y2="430" className={styles.lineA} />
        </g>
      )}

      {variant === 'slash' && (
        <g>
          <polygon points="-60,520 110,520 370,-20 200,-20" className={styles.fillA} />
          <polygon points="150,520 250,520 510,-20 410,-20" className={styles.fillB} />
          <line x1="132" y1="520" x2="392" y2="-20" className={styles.lineA} />
          <line x1="262" y1="520" x2="522" y2="-20" className={styles.accLine} />
        </g>
      )}

      {variant === 'pulse' && (
        <g>
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1="0" y1={50 + i * 50} x2="400" y2={50 + i * 50} className={styles.faint} />
          ))}
          <path
            d="M-10 210 H100 L128 175 L154 250 L188 70 L222 330 L250 210 H410"
            className={styles.ghost}
          />
          <path
            d="M-10 330 H100 L128 295 L154 370 L188 190 L222 450 L250 330 H410"
            className={styles.ghost}
          />
          <path
            d="M-10 270 H110 L135 230 L160 300 L195 120 L230 380 L255 270 H410"
            className={styles.pulse}
          />
        </g>
      )}

      {variant === 'grid' && (
        <g>
          <defs>
            <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.3" className={styles.hole} />
            </pattern>
          </defs>
          <rect width="400" height="500" fill={`url(#${patternId})`} />
          <circle cx="320" cy="150" r="170" className={styles.lineA} />
          <circle cx="320" cy="150" r="120" className={styles.lineB} />
          <circle cx="320" cy="150" r="140" className={styles.arc} transform="rotate(20 320 150)" />
          <line x1="40" y1="440" x2="240" y2="440" className={styles.accLine} />
        </g>
      )}
    </svg>
  );
}
