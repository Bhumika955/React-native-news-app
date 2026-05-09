'use client';
// src/app/bookmarks/page.tsx
import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { toggleBookmark, clearBookmarks } from '@/store/slices/bookmarksSlice';
import ArticleCard from '@/components/ui/ArticleCard';
import { EmptyState } from '@/components/ui/primitives';
import { Article } from '@/types';

export default function Bookmarks() {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector(s => s.bookmarks);
  const bookmarkedIds = new Set(items.map(a => a.id));
  const handleBookmark = useCallback((a: Article) => dispatch(toggleBookmark(a)), [dispatch]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bookmarks</h1>
          <p className="text-sm text-gray-500 mt-1">
            {items.length} saved article{items.length !== 1 ? 's' : ''}
          </p>
        </div>
        {items.length > 0 && (
          <button
            onClick={() => { if (window.confirm('Clear all bookmarks?')) dispatch(clearBookmarks()); }}
            className="flex items-center gap-1.5 text-sm font-semibold text-red-600 border-2 border-red-100 hover:bg-red-600 hover:text-white hover:border-red-600 px-3 py-1.5 rounded-xl transition-all"
          >
            🗑️ Clear all
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          emoji="🔖"
          title="No bookmarks yet"
          subtitle="Tap the bookmark icon on any article to save it here. Bookmarks persist across browser sessions."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(a => (
            <ArticleCard key={a.id} article={a} isBookmarked={bookmarkedIds.has(a.id)} onBookmark={handleBookmark} />
          ))}
        </div>
      )}
    </div>
  );
}