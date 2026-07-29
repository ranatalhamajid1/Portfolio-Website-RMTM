export default function BlogLoading() {
  return (
    <div className="min-h-screen">
      {/* Hero skeleton */}
      <div className="relative h-[340px] sm:h-[420px] animate-pulse bg-[var(--glass)]" />

      {/* Content skeleton */}
      <div className="mx-auto max-w-[860px] px-5 sm:px-8 pb-24 pt-10">
        <div className="mb-5 h-4 w-28 rounded-full bg-[var(--glass)]" />
        <div className="mb-4 h-10 w-3/4 rounded-lg bg-[var(--glass)]" />
        <div className="mb-10 h-7 w-1/2 rounded-lg bg-[var(--glass)]" />
        <div className="mb-10 h-px w-full bg-[var(--border)]" />
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-4 w-full rounded-full bg-[var(--glass)]" />
          ))}
          <div className="h-4 w-2/3 rounded-full bg-[var(--glass)]" />
        </div>
      </div>
    </div>
  );
}
