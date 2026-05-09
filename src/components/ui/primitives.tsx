// src/components/ui/primitives.tsx

export function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse">
      <div className="w-full h-48 bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between">
          <div className="h-4 w-20 bg-gray-200 rounded-full" />
          <div className="h-4 w-12 bg-gray-200 rounded" />
        </div>
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-3/4 bg-gray-200 rounded" />
        <div className="h-3 w-24 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

export function Spinner({ size = 24 }: { size?: number }) {
  return (
    <div
      className="rounded-full border-4 border-gray-200 border-t-blue-600 animate-spin mx-auto"
      style={{ width: size, height: size }}
    />
  );
}

export function EmptyState({
  emoji = '📭', title, subtitle, action,
}: { emoji?: string; title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center gap-3">
      <div className="text-5xl">{emoji}</div>
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      {subtitle && <p className="text-sm text-gray-500 max-w-xs leading-relaxed">{subtitle}</p>}
      {action}
    </div>
  );
}

export function ErrorBanner({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex items-center gap-2 bg-red-50 border-l-4 border-red-500 rounded-lg p-3 mb-4">
      <span>⚠️</span>
      <span className="flex-1 text-sm text-red-700">{message}</span>
      {onRetry && (
        <button onClick={onRetry} className="bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded">
          Retry
        </button>
      )}
    </div>
  );
}