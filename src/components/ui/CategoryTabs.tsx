'use client';
// src/components/ui/CategoryTabs.tsx
import { memo } from 'react';
import { Category } from '@/types';

const CATS: { id: Category; label: string; emoji: string; color: string }[] = [
  { id: 'general',       label: 'Top News',      emoji: '🏆', color: 'bg-blue-600' },
  { id: 'technology',    label: 'Technology',    emoji: '💻', color: 'bg-indigo-500' },
  { id: 'business',      label: 'Business',      emoji: '📈', color: 'bg-green-500' },
  { id: 'sports',        label: 'Sports',        emoji: '⚽', color: 'bg-red-500' },
  { id: 'entertainment', label: 'Entertainment', emoji: '🎬', color: 'bg-amber-500' },
  { id: 'health',        label: 'Health',        emoji: '🏥', color: 'bg-emerald-500' },
  { id: 'science',       label: 'Science',       emoji: '🔬', color: 'bg-cyan-500' },
];

interface Props { selected: Category; onSelect: (c: Category) => void; }

const CategoryTabs = memo(({ selected, onSelect }: Props) => (
  <div className="overflow-x-auto scrollbar-hide -mx-4 px-4">
    <div className="flex gap-2 py-3 min-w-max">
      {CATS.map(c => {
        const active = c.id === selected;
        return (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold border-2 transition-all whitespace-nowrap
              ${active
                ? `${c.color} text-white border-transparent`
                : 'bg-white text-gray-500 border-gray-200 hover:border-blue-400 hover:text-blue-600'
              }`}
          >
            <span>{c.emoji}</span>
            <span>{c.label}</span>
          </button>
        );
      })}
    </div>
  </div>
));

CategoryTabs.displayName = 'CategoryTabs';
export default CategoryTabs;