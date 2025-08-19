import type { Locale } from './i18n';

export interface PostFrontmatter {
  title: string;
  slug?: string;
  date: string;
  updated?: string;
  desc: string;
  thumbnail?: string;
  category: string;
  tags: string[];
  lang: Locale;
  draft?: boolean;
  readingTime?: number;
  canonical?: string;
}

export interface Post extends PostFrontmatter {
  content: string;
  slug: string;
  readingTime: number;
  excerpt?: string;
}

export interface Category {
  name: string;
  slug: string;
  count: number;
}

export interface Tag {
  name: string;
  slug: string;
  count: number;
}