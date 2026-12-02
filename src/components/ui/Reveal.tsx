import { createElement, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';
import styles from './Reveal.module.css';

type Props = {
  as?: ElementType;
  /** Atraso em ms para escalonar elementos irmãos. */
  delay?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Entrada suave ao rolar a página: só opacity e transform.
 * Dispara uma vez; sem JS ou com prefers-reduced-motion o conteúdo aparece direto.
 */
export function Reveal({ as = 'div', delay = 0, className, children }: Props) {
  const { ref, inView } = useInView<HTMLElement>();

  return createElement(
    as,
    {
      ref,
      className: [styles.reveal, inView ? styles.shown : '', className].filter(Boolean).join(' '),
      style: { '--d': `${delay}ms` } as CSSProperties,
    },
    children,
  );
}
