// src/store/slices/searchSlice.ts
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Article } from '@/types';
import { newsService } from '@/services/newApi';

interface SearchState {
  query: string;
  results: Article[];
  totalResults: number;
  currentPage: number;
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  recentSearches: string[];
}

const initialState: SearchState = {
  query: '',
  results: [],
  totalResults: 0,
  currentPage: 1,
  isLoading: false,
  isLoadingMore: false,
  error: null,
  hasMore: false,
  recentSearches: [],
};

export const searchNews = createAsyncThunk(
  'search/search',
  async ({ query, page = 1 }: { query: string; page?: number }, { rejectWithValue }) => {
    try {
      const result = await newsService.searchNews(query, page);
      return { ...result, page };
    } catch (e: any) {
      return rejectWithValue(e.message ?? 'Search failed');
    }
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery(s, a: PayloadAction<string>) { s.query = a.payload; },
    clearResults(s) {
      s.results = []; s.query = ''; s.totalResults = 0;
      s.currentPage = 1; s.hasMore = false; s.error = null;
    },
    addRecentSearch(s, a: PayloadAction<string>) {
      const t = a.payload.trim();
      if (!t) return;
      s.recentSearches = [t, ...s.recentSearches.filter(x => x !== t)].slice(0, 10);
    },
    removeRecentSearch(s, a: PayloadAction<string>) {
      s.recentSearches = s.recentSearches.filter(x => x !== a.payload);
    },
    clearRecentSearches(s) { s.recentSearches = []; },
  },
  extraReducers: b => {
    b.addCase(searchNews.pending, (s, a) => {
      if (a.meta.arg.page === 1) { s.isLoading = true; s.results = []; }
      else s.isLoadingMore = true;
      s.error = null;
    });
    b.addCase(searchNews.fulfilled, (s, a) => {
      s.isLoading = false; s.isLoadingMore = false;
      if (a.payload.page === 1) {
        s.results = a.payload.articles;
      } else {
        const ids = new Set(s.results.map(x => x.id));
        s.results = [...s.results, ...a.payload.articles.filter(x => !ids.has(x.id))];
      }
      s.totalResults = a.payload.totalResults;
      s.currentPage = a.payload.page + 1;
      s.hasMore = s.results.length < a.payload.totalResults;
    });
    b.addCase(searchNews.rejected, (s, a) => {
      s.isLoading = false; s.isLoadingMore = false;
      s.error = a.payload as string;
    });
  },
});

export const { setQuery, clearResults, addRecentSearch, removeRecentSearch, clearRecentSearches } = searchSlice.actions;
export default searchSlice.reducer;