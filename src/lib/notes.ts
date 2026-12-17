import type { CollectionEntry } from 'astro:content';

export type Note = CollectionEntry<'notes'>;

export function categoryPath(note: Note) {
  return note.id.split('/').slice(0, -1);
}

export function categoryName(path: string) {
  return path.split('/').filter(Boolean).map((part) => part.replaceAll('-', ' ').replaceAll('_', ' ')).map((part) => part.charAt(0).toLocaleUpperCase('pt-BR') + part.slice(1)).join(' / ');
}

export function getCategories(notes: Note[]) {
  const categories = new Map<string, { name: string; count: number }>();
  for (const note of notes) {
    const parts = categoryPath(note);
    for (let index = 1; index <= parts.length; index += 1) {
      const key = parts.slice(0, index).join('/');
      const current = categories.get(key) ?? { name: categoryName(key), count: 0 };
      current.count += 1;
      categories.set(key, current);
    }
  }
  return [...categories.entries()].map(([path, value]) => ({ path, ...value })).sort((a, b) => a.path.localeCompare(b.path, 'pt-BR'));
}

export function noteUrl(note: Note) {
  return `/nota/${note.id.split('/').map(encodeURIComponent).join('/')}`;
}

export function statusLabel(status: Note['data']['status']) {
  return { seed: 'Pendente', growing: 'Em estudo', evergreen: 'Concluída' }[status];
}
