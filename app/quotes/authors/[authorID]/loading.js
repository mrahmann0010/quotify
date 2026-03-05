export default function Loading() {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <div className="animate-pulse space-y-5 max-w-2xl w-full px-5 pt-16">
        {/* Author header skeleton */}
        <div className="flex gap-4 items-center mb-6">
          <div className="w-16 h-16 skeleton-shimmer rounded-full flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-6 skeleton-shimmer rounded w-1/2" />
            <div className="h-4 skeleton-shimmer rounded w-3/4" />
          </div>
        </div>
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-20 skeleton-shimmer rounded-xl border border-border"
          />
        ))}
      </div>
    </div>
  );
}
