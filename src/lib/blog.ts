import indexData from '@/data/blog-index.json';

export type BlogPostMeta = {
  slug: string;
  title: string;
  icon: string;
  category: string;
  order: number;
  summary: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  icon: string;
  category: string;
  html: string;
};

export const blogIndex = (indexData as BlogPostMeta[]).slice().sort((a, b) => a.order - b.order);

const postModules = import.meta.glob<{ default: BlogPost }>('../data/blog/*.json', { eager: true });

export function loadPost(slug: string): Promise<BlogPost> {
  const module = postModules[`../data/blog/${slug}.json`];
  if (!module) return Promise.reject(new Error(`Unknown post: ${slug}`));
  return Promise.resolve(module.default);
}

export function getReadTime(slug: string) {
  const module = postModules[`../data/blog/${slug}.json`];
  return module ? readingTime(module.default.html) : 1;
}

export function getPostMeta(slug: string): BlogPostMeta | undefined {
  return blogIndex.find((post) => post.slug === slug);
}

export function stripHtml(html: string) {
  return html
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function readingTime(html: string) {
  const words = stripHtml(html).split(' ').filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function getCategories() {
  return Array.from(new Set(blogIndex.map((post) => post.category)));
}
