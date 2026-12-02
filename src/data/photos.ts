/**
 * Fotos reais entram automaticamente: basta colocar o arquivo em
 * src/assets/photos com o nome da chave (jpg, jpeg, png, webp ou avif).
 *
 *   hero.jpg                 -> fundo da primeira dobra
 *   about.jpg                -> retrato na seção Sobre (proporção 4:5)
 *   goal-hipertrofia.jpg     -> card do objetivo
 *   goal-emagrecimento.jpg
 *   goal-condicionamento.jpg
 *   goal-forca.jpg
 *   gallery-1.jpg ... gallery-6.jpg
 *
 * Sem arquivo, o espaço mostra a arte vetorial padrão do projeto.
 */

const modules = import.meta.glob<string>('../assets/photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const byName: Record<string, string> = {};

for (const [path, url] of Object.entries(modules)) {
  const file = path.split('/').pop() ?? '';
  byName[file.replace(/\.[^.]+$/, '')] = url;
}

export function getPhoto(key: string): string | undefined {
  return byName[key];
}
