'use client';
// src/components/ui/ArticleCard.tsx
import { memo } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Article } from '@/types';
import { formatRelative } from '@/lib/formatDate';

interface Props {
  article: Article;
  isBookmarked: boolean;
  onBookmark: (a: Article) => void;
  featured?: boolean;
}

const ArticleCard = memo(({ article, isBookmarked, onBookmark, featured }: Props) => {
  const router = useRouter();

  const go = () => {
    // Store article in sessionStorage so the detail page can read it
    sessionStorage.setItem(`article_${article.id}`, JSON.stringify(article));
    router.push(`/article/${encodeURIComponent(article.id)}`);
  };

  return (
    <article className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col ${featured ? 'ring-1 ring-blue-100' : ''}`}>
      {/* Image */}
      <button onClick={go} className="block w-full text-left focus:outline-none">
        {article.urlToImage ? (
          <div className={`relative w-full overflow-hidden bg-gray-100 ${featured ? 'h-56' : 'h-48'}`}>
            <Image
              src={article.urlToImage}
              alt={article.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </div>
        ) : (
          <div className={`w-full bg-gray-50 flex items-center justify-center text-5xl ${featured ? 'h-56' : 'h-48'}`}>
            📰
          </div>
        )}
      </button>

      {/* Body */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        {/* Meta */}
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full truncate max-w-[55%]">
            {article.source.name}
          </span>
          <span className="text-[11px] text-gray-400">{formatRelative(article.publishedAt)}</span>
        </div>

        {/* Title */}
        <button onClick={go} className="text-left focus:outline-none">
          <h2 className={`font-semibold text-gray-900 leading-snug line-clamp-2 hover:text-blue-600 transition-colors ${featured ? 'text-lg' : 'text-base'}`}>
            {article.title}
          </h2>
        </button>

        {/* Description */}
        {article.description && (
          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{article.description}</p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-1">
          <span className="text-xs text-gray-400 truncate flex-1 mr-2">{article.author ?? ''}</span>
          <button
            onClick={() => onBookmark(article)}
            title={isBookmarked ? 'Remove bookmark' : 'Save article'}
            className={`text-lg transition-all hover:scale-110 ${isBookmarked ? 'opacity-100' : 'opacity-40 hover:opacity-100'}`}
          >
            {isBookmarked ? '🔖' : '🔗'}
          </button>
        </div>
      </div>
    </article>
  );
});

ArticleCard.displayName = 'ArticleCard';
export default ArticleCard;