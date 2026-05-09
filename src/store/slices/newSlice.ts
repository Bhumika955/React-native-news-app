// src/store/slices/newsSlice.ts
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Article, Category } from '@/types';
import { newsService } from '@/services/newApi';

interface NewsState {
  articles: Article[];
  totalResults: number;
  currentPage: number;
  selectedCategory: Category;
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  lastFetchedAt: number | null;
}

const initialState: NewsState = {
  articles: [],
  totalResults: 0,
  currentPage: 1,
  selectedCategory: 'general',
  isLoading: false,
  isLoadingMore: false,
  error: null,
  hasMore: true,
  lastFetchedAt: null,
};

export const fetchNews = createAsyncThunk(
  'news/fetch',
  async (params: { category: Category }, { rejectWithValue }) => {
    try {
      return await newsService.fetchNews({ ...params, page: 1, pageSize: 10 });
    } catch (e: any) {
      return rejectWithValue(e.message ?? 'Failed to fetch news');
    }
  }
);

export const fetchMoreNews = createAsyncThunk(
  'news/fetchMore',
  async (params: { category: Category; page: number }, { rejectWithValue }) => {
    try {
      return await newsService.fetchNews({ ...params, pageSize: 10 });
    } catch (e: any) {
      return rejectWithValue(e.message ?? 'Failed to load more');
    }
  }
);

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<Category>) {
      state.selectedCategory = action.payload;
      state.articles = [];
      state.currentPage = 1;
      state.hasMore = true;
      state.error = null;
    },
  },
  extraReducers: b => {
    b.addCase(fetchNews.pending, s => { s.isLoading = true; s.error = null; });
    b.addCase(fetchNews.fulfilled, (s, a) => {
      s.isLoading = false;
      s.articles = a.payload.articles;
      s.totalResults = a.payload.totalResults;
      s.currentPage = 2;
      s.hasMore = a.payload.articles.length < a.payload.totalResults;
      s.lastFetchedAt = Date.now();
    });
    b.addCase(fetchNews.rejected, (s, a) => { s.isLoading = false; s.error = a.payload as string; });

    b.addCase(fetchMoreNews.pending, s => { s.isLoadingMore = true; });
    b.addCase(fetchMoreNews.fulfilled, (s, a) => {
      s.isLoadingMore = false;
      const ids = new Set(s.articles.map(x => x.id));
      const fresh = a.payload.articles.filter(x => !ids.has(x.id));
      s.articles = [...s.articles, ...fresh];
      s.currentPage += 1;
      s.hasMore = fresh.length > 0 && s.articles.length < a.payload.totalResults;
    });
    b.addCase(fetchMoreNews.rejected, (s, a) => { s.isLoadingMore = false; s.error = a.payload as string; });
  },
});

export const { setCategory } = newsSlice.actions;
export default newsSlice.reducer;