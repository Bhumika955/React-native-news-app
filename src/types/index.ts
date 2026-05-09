// src/types/index.ts

export interface Article {
  id: string;
  title: string;
  description: string | null;
  content: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  source: { id: string | null; name: string };
  author: string | null;
}

export type Category =
  | 'general'
  | 'business'
  | 'technology'
  | 'sports'
  | 'entertainment'
  | 'health'
  | 'science';

export interface FetchNewsParams {
  category?: Category;
  query?: string;
  page?: number;
  pageSize?: number;
}