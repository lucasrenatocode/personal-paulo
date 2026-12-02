# Paulo Rodrigo | Landing page

React + TypeScript + Vite + CSS Modules (sem Tailwind).

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção em dist/
```

## Onde editar

- `src/data/site.ts`: nome, WhatsApp, Instagram, navegação, mensagem padrão.
- `src/data/content.ts`: todos os textos das seções (Sobre, Método, Objetivos, Galeria, CTA).
  Em `about.facts`, preencha `value` para exibir formação, experiência e especialidades.
- `src/assets/photos/`: coloque as fotos reais (nomes em `src/data/photos.ts`).
  Sem foto, o espaço mostra a arte vetorial padrão; com foto, ela entra automaticamente.

## Antes de publicar

- Em `index.html`, troque `og:image` e `twitter:image` por URL absoluta e adicione `og:url` e `canonical`.
- Substitua `public/og.png` por uma imagem com a foto real do Paulo, se desejar.

## Estrutura

```
src/
  components/{layout,sections,ui}
  data/        conteúdo e configuração
  hooks/       useInView, useActiveSection, useBodyLock
  styles/      global.css e shared.module.css
```
