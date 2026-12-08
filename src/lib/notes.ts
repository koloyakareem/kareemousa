import indexData from '@/data/notes-index.json';

export type NoteMeta = {
  slug: string;
  title: string;
  icon: string;
  category: string;
  order: number;
  summary: string;
};

export type NoteContent = {
  slug: string;
  title: string;
  icon: string;
  category: string;
  html: string;
};

export const noteIndex = (indexData as NoteMeta[]).slice().sort((a, b) => a.order - b.order);

const noteModules = import.meta.glob<{ default: NoteContent }>('../data/notes/*.json');

export function loadNote(slug: string): Promise<NoteContent> {
  const loader = noteModules[`../data/notes/${slug}.json`];
  if (!loader) return Promise.reject(new Error(`Unknown note: ${slug}`));
  return loader().then((module) => module.default);
}

export function getNoteMeta(slug: string): NoteMeta | undefined {
  return noteIndex.find((note) => note.slug === slug);
}
