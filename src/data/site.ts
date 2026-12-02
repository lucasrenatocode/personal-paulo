/**
 * Dados centrais do site. Tudo que o Paulo (ou o cliente) precisar editar
 * fica aqui ou em src/data/content.ts, sem tocar nos componentes.
 */

const WHATSAPP_NUMBER = '558196272581';

export const site = {
  name: 'Paulo Rodrigo',
  role: 'Personal Trainer',
  instagram: {
    handle: '@atleta_gym',
    url: 'https://www.instagram.com/atleta_gym/',
  },
  whatsapp: {
    display: '+55 81 9627-2581',
    number: WHATSAPP_NUMBER,
  },
} as const;

/** Link direto do WhatsApp, com mensagem inicial opcional. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultMessage =
  'Olá, Paulo! Vim pelo seu site e quero saber mais sobre o acompanhamento de treino.';

export type NavItem = { id: string; label: string };

export const navItems: NavItem[] = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'metodo', label: 'Método' },
  { id: 'objetivos', label: 'Objetivos' },
  { id: 'contato', label: 'Contato' },
];