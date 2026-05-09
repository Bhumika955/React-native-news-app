'use client';
// src/app/search/page.tsx
import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { useDebounce } from '@/hooks/useDebounce';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import {
  setQuery, clearResults, addRecentSearch,
  removeRecentSearch, clearRecentSearches, searchNews,
} from '@/store/slices/searchSlice';
import { toggleBookmark } from '@/store/slices/bookmarksSlice';
import ArticleCard from '@/components/ui/ArticleCard';
import { SkeletonCard, Spinner, EmptyState } from '@/components/ui/primitives';
import { Article } from '@/types';

export default function Search() {
  const dispatch = useAppDispatch();
  const { query, results, isLoading, isLoadingMore, error, hasMore, currentPage, recentSearches } =
    useAppSelector(s => s.search);
  const bookmarkedIds = useAppSelector(s => new Set(s.bookmarks.items.map(a => a.id)));

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (debouncedQuery.trim().length >= 2) {
      dispatch(searchNews({ query: debouncedQuery, page: 1 }));
    } else if (!debouncedQuery.trim()) {
      dispatch(clearResults());
    }
  }, [debouncedQuery, dispatch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    dispatch(addRecentSearch(q));
    dispatch(searchNews({ query: q, page: 1 }));
  };

  const handleRecentClick = (q: string) => {
    dispatch(setQuery(q));
    dispatch(addRecentSearch(q));
    dispatch(searchNews({ query: q, page: 1 }));
  };

  const loadMore = useCallback(() => {
    if (!isLoadingMore && !isLoading && hasMore && query.trim()) {
      dispatch(searchNews({ query: query.trim(), page: currentPage }));
    }
  }, [dispatch, isLoadingMore, isLoading, hasMore, query, currentPage]);

  const sentinelRef = useInfiniteScroll({ hasMore, isLoading: isLoadingMore, onLoadMore: loadMore });
  const handleBookmark = useCallback((a: Article) => dispatch(toggleBookmark(a)), [dispatch]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold tracking-tight mb-5">Search</h1>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <div className="flex-1 flex items-center gap-2 bg-white border-2 border-gray-200 focus-within:border-blue-500 rounded-full px-4 transition-colors">
          <span className="text-gray-400">🔍</span>
          <input
            value={query}
            onChange={e => dispatch(setQuery(e.target.value))}
            placeholder="Search news, topics, keywords…"
            className="flex-1 h-12 bg-transparent outline-none text-gray-800 placeholder-gray-400 text-sm"
            autoComplete="off"
          />
          {query && (
            <button type="button" onClick={() => { dispatch(setQuery('')); dispatch(clearResults()); }}
              className="text-gray-400 hover:text-gray-700 text-sm px-1">✕</button>
          )}
        </div>
        <button type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-full text-sm font-semibold transition-colors">
          Search
        </button>
      </form>

      {/* Recent searches */}
      {!query && recentSearches.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Recent Searches</span>
            <button onClick={() => dispatch(clearRecentSearches())} className="text-xs text-blue-600">Clear all</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map(s => (
              <div key={s} className="flex items-center bg-white border border-gray-200 rounded-full overflow-hidden">
                <button onClick={() => handleRecentClick(s)} className="pl-3 pr-2 py-1.5 text-sm text-gray-600 hover:text-gray-900">
                  🕐 {s}
                </button>
                <button onClick={() => dispatch(removeRecentSearch(s))}
                  className="pr-3 py-1.5 text-xs text-gray-400 hover:text-red-500 border-l border-gray-200 pl-2">✕</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty prompt */}
      {!query && recentSearches.length === 0 && (
        <EmptyState emoji="🔎" title="Search the news" subtitle="Type at least 2 characters to search articles" />
      )}

      {error && <p className="text-red-600 text-sm mb-4">⚠️ {error}</p>}

      {/* Skeletons */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* Results */}
      {!isLoading && results.length > 0 && (
        <>
          <p className="text-sm text-gray-500 mb-3">{results.length} result{results.length !== 1 ? 's' : ''} found</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map(a => (
              <ArticleCard key={a.id} article={a} isBookmarked={bookmarkedIds.has(a.id)} onBookmark={handleBookmark} />
            ))}
          </div>
          <div ref={sentinelRef} className="h-1 mt-4" />
          {isLoadingMore && <div className="py-6"><Spinner /></div>}
          {!hasMore && <p className="text-center text-sm text-gray-400 py-4">No more results</p>}
        </>
      )}

      {/* No results */}
      {!isLoading && results.length === 0 && query.trim().length >= 2 && (
        <EmptyState emoji="🤷" title="No results found" subtitle={`Try different keywords for "${query}"`} />
      )}
    </div>
  );
}