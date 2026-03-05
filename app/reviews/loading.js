export default function Loading() {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <div className="animate-pulse space-y-5 max-w-2xl w-full px-5 pt-16">
        <div className="h-8 w-40 mx-auto skeleton-shimmer rounded-lg" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-4">
            <div className="w-20 h-28 skeleton-shimmer rounded-lg flex-shrink-0" />
            <div className="flex-1 space-y-3 py-1">
              <div className="h-5 skeleton-shimmer rounded w-3/4" />
              <div className="h-4 skeleton-shimmer rounded w-full" />
              <div className="h-4 skeleton-shimmer rounded w-5/6" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
