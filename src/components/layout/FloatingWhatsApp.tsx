import { useEffect, useState } from 'react';
import { defaultMessage, whatsappUrl } from '../../data/site';
import { WhatsAppIcon } from '../ui/Icons';
import styles from './FloatingWhatsApp.module.css';

/**
 * Botão fixo de contato. Aparece depois da primeira dobra e some quando
 * a seção final de contato já está na tela.
 */
export function FloatingWhatsApp() {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const hero = document.getElementById('inicio');
    const contact = document.getElementById('contato');
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const o = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0.2 });
      o.observe(hero);
      observers.push(o);
    }
    if (contact) {
      const o = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { threshold: 0.35 });
      o.observe(contact);
      observers.push(o);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const visible = pastHero && !atContact;

  return (
    <a
      className={[styles.fab, visible ? styles.visible : ''].join(' ')}
      href={whatsappUrl(defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Paulo no WhatsApp"
      tabIndex={visible ? 0 : -1}
    >
      <WhatsAppIcon width={26} height={26} />
    </a>
  );
}
