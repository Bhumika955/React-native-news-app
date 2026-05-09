'use client';
// src/app/page.tsx
import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { usePageVisibility } from '@/hooks/usePageVisibility';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { fetchNews, fetchMoreNews, setCategory } from '@/store/slices/newSlice';
import { toggleBookmark } from '@/store/slices/bookmarksSlice';
import ArticleCard from '@/components/ui/ArticleCard';
import CategoryTabs from '@/components/ui/CategoryTabs';
import { SkeletonCard, Spinner, EmptyState, ErrorBanner } from '@/components/ui/primitives';
import { Article, Category } from '@/types';

export default function Home() {
  const dispatch = useAppDispatch();
  const {
    articles, selectedCategory, isLoading, isLoadingMore,
    error, hasMore, currentPage, lastFetchedAt,
  } = useAppSelector(s => s.news);
  const bookmarkedIds = useAppSelector(s => new Set(s.bookmarks.items.map(a => a.id)));

  // Initial load
  useEffect(() => {
    const stale = !lastFetchedAt || Date.now() - lastFetchedAt > 30 * 60 * 1000;
    if (articles.length === 0 || stale) {
      dispatch(fetchNews({ category: selectedCategory }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  usePageVisibility({
    lastFetchedAt,
    onStale: () => dispatch(fetchNews({ category: selectedCategory })),
  });

  const handleCategory = useCallback((cat: Category) => {
    dispatch(setCategory(cat));
    dispatch(fetchNews({ category: cat }));
  }, [dispatch]);

  const handleRefresh = useCallback(() => {
    dispatch(fetchNews({ category: selectedCategory }));
  }, [dispatch, selectedCategory]);

  const loadMore = useCallback(() => {
    if (!isLoadingMore && !isLoading && hasMore) {
      dispatch(fetchMoreNews({ category: selectedCategory, page: currentPage }));
    }
  }, [dispatch, isLoadingMore, isLoading, hasMore, selectedCategory, currentPage]);

  const sentinelRef = useInfiniteScroll({ hasMore, isLoading: isLoadingMore, onLoadMore: loadMore });
  const handleBookmark = useCallback((a: Article) => dispatch(toggleBookmark(a)), [dispatch]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-3xl font-bold tracking-tight">Headlines</h1>
        <button
          onClick={handleRefresh}
          disabled={isLoading}
          className="text-xl p-2 rounded-xl hover:bg-white transition-all disabled:opacity-50"
          title="Refresh"
        >
          🔄
        </button>
      </div>

      <CategoryTabs selected={selectedCategory} onSelect={handleCategory} />

      {error && <ErrorBanner message={error} onRetry={handleRefresh} />}

      {/* Skeleton */}
      {isLoading && articles.length === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
          {Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* Empty */}
      {!isLoading && articles.length === 0 && (
        <EmptyState
          emoji="📡"
          title="No articles found"
          subtitle="Try a different category"
          action={
            <button onClick={handleRefresh} className="mt-2 bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold">
              Refresh
            </button>
          }
        />
      )}

      {/* Grid */}
      {articles.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
            {articles.map((a, i) => (
              <ArticleCard
                key={a.id}
                article={a}
                isBookmarked={bookmarkedIds.has(a.id)}
                onBookmark={handleBookmark}
                featured={i === 0}
              />
            ))}
          </div>

          {/* IntersectionObserver sentinel */}
          <div ref={sentinelRef} className="h-1 mt-4" />

          {isLoadingMore && <div className="py-6"><Spinner /></div>}
          {!hasMore && articles.length > 0 && (
            <p className="text-center text-sm text-gray-400 py-6">🎉 You're all caught up!</p>
          )}
        </>
      )}
    </div>
  );
}