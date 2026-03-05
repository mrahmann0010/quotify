export default function Loading() {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <div className="animate-pulse space-y-6 max-w-2xl w-full px-5 pt-16">
        <div className="h-8 w-48 mx-auto skeleton-shimmer rounded-lg" />
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-xl skeleton-shimmer border border-border"
          />
        ))}
      </div>
    </div>
  );
}
