import type { ReactNode } from 'react';
import { ArrowRightIcon, InstagramIcon, WhatsAppIcon } from './Icons';
import styles from './Button.module.css';

type Props = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  icon?: 'arrow' | 'whatsapp' | 'instagram';
  /** Abre em nova aba (WhatsApp, Instagram). */
  external?: boolean;
  className?: string;
  'aria-label'?: string;
};

export function Button({
  href,
  children,
  variant = 'primary',
  icon = 'arrow',
  external = false,
  className,
  'aria-label': ariaLabel,
}: Props) {
  const Icon =
    icon === 'whatsapp' ? WhatsAppIcon : icon === 'instagram' ? InstagramIcon : ArrowRightIcon;

  return (
    <a
      className={[styles.button, styles[variant], className].filter(Boolean).join(' ')}
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{children}</span>
      <span className={styles.icon}>
        <Icon width={20} height={20} />
      </span>
    </a>
  );
}
