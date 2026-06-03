export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      <div className="mb-4 h-4 w-16 animate-pulse rounded bg-bg-tertiary" />
      <div className="mb-8 h-7 w-72 animate-pulse rounded bg-bg-tertiary" />
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-lg border border-line bg-bg-secondary" />
        ))}
      </div>
      <div className="space-y-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-16 animate-pulse rounded-lg border border-line bg-bg-secondary" />
        ))}
      </div>
    </div>
  );
}
