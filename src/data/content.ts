/**
 * Textos e estrutura das seções.
 *
 * ATENÇÃO (conteúdo a confirmar com o Paulo):
 *  - `about.facts`: formação, experiência e especialidades. Só aparecem na página
 *    quando `value` estiver preenchido. Nada foi inventado.
 *  - `method.steps`: descrição do acompanhamento. Ajuste ao que ele realmente oferece.
 *  - `goals`: objetivos que podem ser trabalhados. Sem promessa de resultado.
 */

import type { ArtVariant } from '../components/ui/Art';

export const hero = {
  eyebrow: 'Personal Trainer',
  lines: ['Seu corpo.', 'Sua evolução.', 'Seu próximo nível.'],
  subtitle:
    'Acompanhamento personalizado de treino, pensado para o seu objetivo, o seu ritmo e a sua rotina.',
  cta: 'Quero começar',
  scroll: 'Role para ver mais',
} as const;

export const pillars = [
  { label: 'Disciplina', text: 'Treino que cabe na rotina e é levado a sério.' },
  { label: 'Consistência', text: 'Constância todos os dias, sem atalhos.' },
  { label: 'Evolução', text: 'Cada semana um pouco além da anterior.' },
] as const;

export type Fact = { label: string; value?: string };

export const about = {
  eyebrow: 'Sobre o personal',
  title: 'Paulo Rodrigo',
  /** Texto provisório. Substituir pela história real quando o Paulo enviar. */
  lead: 'Treino com orientação profissional, desenhado para o seu objetivo, o seu ritmo e a sua rotina.',
  /** Parágrafo opcional (história, filosofia de trabalho). Deixe vazio para ocultar. */
  body: '',
  /** Preencha `value` para exibir. Itens sem valor ficam ocultos. */
  facts: [
    { label: 'Formação', value: undefined },
    { label: 'Experiência', value: undefined },
    { label: 'Especialidades', value: undefined },
  ] satisfies Fact[],
  cta: 'Conhecer o trabalho no Instagram',
  photoAlt: 'Paulo Rodrigo, personal trainer',
} as const;

export const method = {
  eyebrow: 'Metodologia',
  title: 'Como funciona o acompanhamento',
  intro: 'Um caminho simples, do primeiro contato até a evolução que você quer ver.',
  steps: [
    {
      title: 'Avaliação individual',
      text: 'Uma conversa inicial para entender o seu objetivo, o seu histórico e a sua rotina.',
    },
    {
      title: 'Planejamento de treino',
      text: 'Um plano organizado conforme o seu objetivo, o seu nível e o tempo que você tem.',
    },
    {
      title: 'Acompanhamento da evolução',
      text: 'Acompanhamento do seu progresso ao longo do tempo, com atenção aos detalhes.',
    },
    {
      title: 'Ajustes conforme os objetivos',
      text: 'Revisão do treino sempre que preciso, para a evolução continuar em movimento.',
    },
  ],
} as const;

export type Goal = {
  id: string;
  title: string;
  text: string;
  art: ArtVariant;
  photo: string;
  message: string;
};

export const goalsSection = {
  eyebrow: 'Objetivos',
  title: 'Qual é o seu objetivo?',
  note: 'Os resultados variam de pessoa para pessoa e dependem de dedicação, rotina e alimentação.',
  cta: 'Falar sobre este objetivo',
} as const;

export const goals: Goal[] = [
  {
    id: 'hipertrofia',
    title: 'Hipertrofia',
    text: 'Treino progressivo e técnica bem executada para construir massa muscular.',
    art: 'bar',
    photo: 'goal-hipertrofia',
    message: 'Olá, Paulo! Tenho interesse em treinar hipertrofia. Podemos conversar?',
  },
  {
    id: 'emagrecimento',
    title: 'Emagrecimento',
    text: 'Um plano de treino consistente para apoiar o seu processo, no seu ritmo.',
    art: 'pulse',
    photo: 'goal-emagrecimento',
    message: 'Olá, Paulo! Tenho interesse em treinar para emagrecimento. Podemos conversar?',
  },
  {
    id: 'condicionamento',
    title: 'Condicionamento físico',
    text: 'Mais fôlego, mais disposição e mais energia para o dia a dia.',
    art: 'slash',
    photo: 'goal-condicionamento',
    message: 'Olá, Paulo! Quero melhorar meu condicionamento físico. Podemos conversar?',
  },
  {
    id: 'forca',
    title: 'Desenvolvimento de força',
    text: 'Progressão de cargas com técnica e segurança, semana após semana.',
    art: 'plates',
    photo: 'goal-forca',
    message: 'Olá, Paulo! Quero desenvolver minha força. Podemos conversar?',
  },
];

export const gallerySection = {
  eyebrow: 'Galeria',
  title: 'Treino, rotina e evolução',
  text: 'Registros de treinos, da academia e da evolução dos alunos. Acompanhe o dia a dia no Instagram.',
  cta: 'Ver no Instagram',
} as const;

export type GalleryItem = {
  id: string;
  photo: string;
  alt: string;
  art: ArtVariant;
};

/** Troque as fotos colocando os arquivos gallery-1 ... gallery-6 em src/assets/photos. */
export const gallery: GalleryItem[] = [
  { id: 'g1', photo: 'gallery-1', alt: 'Treino com barra na academia', art: 'bar' },
  { id: 'g2', photo: 'gallery-2', alt: 'Detalhe de equipamento de musculação', art: 'rack' },
  { id: 'g3', photo: 'gallery-3', alt: 'Aluno em treino acompanhado', art: 'plates' },
  { id: 'g4', photo: 'gallery-4', alt: 'Treino de força na academia', art: 'slash' },
  { id: 'g5', photo: 'gallery-5', alt: 'Rotina de treino', art: 'pulse' },
  { id: 'g6', photo: 'gallery-6', alt: 'Evolução e consistência nos treinos', art: 'grid' },
];

export const cta = {
  title: 'Seu próximo nível começa com uma decisão.',
  text: 'Conte qual é o seu objetivo e fale direto com o Paulo pelo WhatsApp.',
  button: 'Falar com Paulo',
} as const;
