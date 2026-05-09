// src/store/index.ts
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore, persistReducer,
  FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER,
} from 'redux-persist';
import createWebStorage from 'redux-persist/lib/storage/createWebStorage';

import newsReducer from './slices/newSlice';
import searchReducer from './slices/searchSlice';
import bookmarksReducer from './slices/bookmarksSlice';

// Next.js SSR safe storage — falls back to noop on server
function createNoopStorage() {
  return {
    getItem: (_key: string) => Promise.resolve(null),
    setItem: (_key: string, value: string) => Promise.resolve(value),
    removeItem: (_key: string) => Promise.resolve(),
  };
}

const storage =
  typeof window !== 'undefined'
    ? createWebStorage('local')
    : createNoopStorage();

const rootReducer = combineReducers({
  news: persistReducer(
    { key: 'news', storage, whitelist: ['articles', 'selectedCategory', 'lastFetchedAt'] },
    newsReducer
  ),
  search: persistReducer(
    { key: 'search', storage, whitelist: ['recentSearches'] },
    searchReducer
  ),
  bookmarks: persistReducer(
    { key: 'bookmarks', storage, whitelist: ['items'] },
    bookmarksReducer
  ),
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: gDM =>
    gDM({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;