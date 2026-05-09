'use client';
// src/app/article/[id]/page.tsx
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { toggleBookmark } from '@/store/slices/bookmarksSlice';
import { Article } from '@/types';
import { formatFull } from '@/lib/formatDate';

export default function ArticleDetail() {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [article, setArticle] = useState<Article | null>(null);
  const isBookmarked = useAppSelector(s => s.bookmarks.items.some(a => a.id === article?.id));

  // Try sessionStorage first, then bookmarks store
  const bookmarks = useAppSelector(s => s.bookmarks.items);

  useEffect(() => {
    if (!id) return;
    const key = `article_${decodeURIComponent(id as string)}`;
    const raw = sessionStorage.getItem(key);
    if (raw) {
      setArticle(JSON.parse(raw));
    } else {
      // Fallback: find in bookmarks
      const found = bookmarks.find(a => a.id === decodeURIComponent(id as string));
      if (found) setArticle(found);
    }
  }, [id, bookmarks]);

  if (!article) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <p className="text-gray-500">Article not found.</p>
        <button onClick={() => router.push('/')} className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold">
          ← Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-5 gap-3">
        <button onClick={() => router.back()}
          className="flex items-center gap-1 text-sm font-semibold text-blue-600 border-2 border-blue-100 hover:bg-blue-50 px-3 py-1.5 rounded-xl transition-colors">
          ← Back
        </button>
        <div className="flex gap-2">
          <button
            onClick={() => dispatch(toggleBookmark(article))}
            className={`flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-xl border-2 transition-all
              ${isBookmarked
                ? 'border-amber-400 text-amber-600 bg-amber-50'
                : 'border-gray-200 text-gray-500 hover:border-amber-400 hover:text-amber-600'
              }`}
          >
            {isBookmarked ? '🔖 Saved' : '🔗 Save'}
          </button>
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-3 py-1.5 rounded-xl transition-colors"
          >
            Full Article ↗
          </a>
        </div>
      </div>

      {/* Article card */}
      <article className="bg-white rounded-2xl overflow-hidden shadow-md">
        {article.urlToImage && (
          <div className="relative w-full h-64">
            <Image src={article.urlToImage} alt={article.title} fill className="object-cover" sizes="672px" />
          </div>
        )}

        <div className="p-6 space-y-4">
          {/* Meta */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              {article.source.name}
            </span>
            <span className="text-xs text-gray-400">{formatFull(article.publishedAt)}</span>
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-900 leading-snug">{article.title}</h1>

          {/* Author */}
          {article.author && (
            <p className="text-sm text-gray-400">By {article.author}</p>
          )}

          {/* Description */}
          {article.description && (
            <p className="text-base text-gray-600 italic border-l-4 border-blue-500 pl-4 leading-relaxed">
              {article.description}
            </p>
          )}

          {/* Content */}
          {article.content ? (
            <div className="space-y-4">
              {article.content
                .split('\n')
                .filter(Boolean)
                .map((p, i) => (
                  <p key={i} className="text-gray-700 text-base leading-relaxed">
                    {p.replace(/\[\+\d+ chars\]/, '')}
                  </p>
                ))}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-xl p-6 text-center space-y-3">
              <p className="text-gray-500 text-sm">Full content is on the publisher's site.</p>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-full"
              >
                Read on {article.source.name} ↗
              </a>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}