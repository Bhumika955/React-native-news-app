'use client';
// src/components/layout/Navbar.tsx
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppSelector } from '@/hooks/redux';

const links = [
  { href: '/', label: 'Home', emoji: '🏠' },
  { href: '/search', label: 'Search', emoji: '🔍' },
  { href: '/bookmarks', label: 'Bookmarks', emoji: '🔖' },
];

export default function Navbar() {
  const pathname = usePathname();
  const bookmarkCount = useAppSelector(s => s.bookmarks.items.length);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <span className="text-lg font-bold tracking-tight">📰 NewsApp</span>
        <div className="flex gap-1">
          {links.map(l => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors
                  ${active
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
                  }`}
              >
                <span>{l.emoji}</span>
                <span className="hidden sm:inline">{l.label}</span>
                {l.href === '/bookmarks' && bookmarkCount > 0 && (
                  <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                    {bookmarkCount}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}