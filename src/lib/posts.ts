import { getCollection, type CollectionEntry } from 'astro:content';
import { LANG_META, articlePath, type Lang } from './i18n';

export type Post = CollectionEntry<'posts'>;

/** O id do glob inclui a pasta do idioma: pt/comboio-noturno. */
export function postSlug(post: Post): string {
  return post.id.split('/').slice(1).join('/');
}

export function postHref(post: Post): string {
  return articlePath(post.data.lang as Lang, postSlug(post));
}

export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => data.lang === lang && !data.draft);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export async function getTranslations(translationKey: string): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => data.translationKey === translationKey && !data.draft);
  return posts.sort((a, b) => a.data.lang.localeCompare(b.data.lang));
}

export function readingMinutes(post: Post): number {
  const words = (post.body || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(LANG_META[lang].locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
