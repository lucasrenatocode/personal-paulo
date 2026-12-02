import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { navItems, site, whatsappUrl, defaultMessage } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useBodyLock } from '../../hooks/useBodyLock';
import { CloseIcon, MenuIcon } from '../ui/Icons';
import styles from './Header.module.css';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(navItems.map((item) => item.id));

  useBodyLock(open);

  // Fundo sólido depois da primeira dobra (IntersectionObserver, sem listener de scroll)
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Esc fecha o menu; ao passar para desktop o menu fecha sozinho
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close(true);
    };
    const media = window.matchMedia('(min-width: 900px)');
    const onChange = () => media.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    media.addEventListener('change', onChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      media.removeEventListener('change', onChange);
    };
  }, [open, close]);

  return (
    <>
      <div ref={sentinelRef} className={styles.sentinel} aria-hidden="true" />
      <header className={[styles.header, scrolled || open ? styles.solid : ''].join(' ')}>
        <div className={styles.inner}>
          <a href="#inicio" className={styles.brand} onClick={() => close()} aria-label={`${site.name}, início`}>
            <span className={styles.mark} aria-hidden="true" />
            <span className={styles.brandName}>
              Paulo <span>Rodrigo</span>
            </span>
          </a>

          <nav className={styles.desktopNav} aria-label="Principal">
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={styles.link}
                    aria-current={active === item.id ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            className={styles.headerCta}
            href={whatsappUrl(defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>

          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon width={24} height={24} /> : <MenuIcon width={24} height={24} />}
          </button>
        </div>

        <nav
          id="menu-mobile"
          className={[styles.mobileNav, open ? styles.mobileOpen : ''].join(' ')}
          aria-label="Menu mobile"
          inert={!open}
        >
          <ul>
            {navItems.map((item, index) => (
              <li key={item.id} style={{ '--i': index } as CSSProperties}>
                <a
                  href={`#${item.id}`}
                  onClick={() => close()}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  <span className={styles.num}>{String(index + 1).padStart(2, '0')}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className={styles.mobileCta}
            href={whatsappUrl(defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => close()}
          >
            Falar no WhatsApp
          </a>
        </nav>
      </header>
    </>
  );
}
