function SkeletonLine({ width = 'w-full' }) {
  return <div className={`skeleton rounded h-3.5 ${width}`} />;
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
      <div className="flex items-center justify-between gap-4">
        <SkeletonLine width="w-1/3" />
        <SkeletonLine width="w-16" />
      </div>
      <SkeletonLine width="w-2/3" />
      <SkeletonLine width="w-1/2" />
    </div>
  );
}

export function SkeletonStatCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
          <SkeletonLine width="w-1/2" />
          <SkeletonLine width="w-1/3" />
        </div>
      ))}
    </div>
  );
}

export default function DashboardSkeleton({ cards = 3 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: cards }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
