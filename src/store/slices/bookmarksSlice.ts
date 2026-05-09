// src/store/slices/bookmarksSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Article } from '@/types';

interface BookmarksState { items: Article[] }

const bookmarksSlice = createSlice({
  name: 'bookmarks',
  initialState: { items: [] } as BookmarksState,
  reducers: {
    toggleBookmark(s, a: PayloadAction<Article>) {
      const idx = s.items.findIndex(x => x.id === a.payload.id);
      if (idx >= 0) s.items.splice(idx, 1);
      else s.items.unshift(a.payload);
    },
    clearBookmarks(s) { s.items = []; },
  },
});

export const { toggleBookmark, clearBookmarks } = bookmarksSlice.actions;
export default bookmarksSlice.reducer;