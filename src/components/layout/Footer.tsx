import { navItems, site, whatsappUrl } from '../../data/site';
import { InstagramIcon, WhatsAppIcon } from '../ui/Icons';
import shared from '../../styles/shared.module.css';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={shared.wrap}>
        <div className={styles.top}>
          <div className={styles.identity}>
            <p className={styles.name}>
              Paulo <span>Rodrigo</span>
            </p>
            <p className={styles.role}>{site.role}</p>
          </div>

          <nav aria-label="Navegação do rodapé" className={styles.col}>
            <h2 className={styles.colTitle}>Navegação</h2>
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={styles.link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h2 className={styles.colTitle}>Contato</h2>
            <ul>
              <li>
                <a
                  className={styles.link}
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon width={18} height={18} />
                  {site.whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  className={styles.link}
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon width={18} height={18} />
                  {site.instagram.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className={styles.legal}>
          © {year} {site.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
