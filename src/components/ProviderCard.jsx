export default function ProviderCard({ provider, onBook }) {
  const fullStars = Math.floor(provider.rating);
  const hasHalf = provider.rating - fullStars >= 0.5;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col gap-4">
      {/* Name + specialty + rating */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#0F172A]">{provider.name}</h3>
          <span className="inline-block mt-1.5 bg-sky-100 text-[#0EA5E9] text-xs font-semibold px-3 py-1 rounded-full">
            {provider.specialty}
          </span>
        </div>
        <div className="shrink-0 flex flex-col items-end gap-1">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => {
              let fill = 'text-gray-200';
              if (i < fullStars) fill = 'text-yellow-400';
              else if (i === fullStars && hasHalf) fill = 'text-yellow-300';
              return (
                <svg key={i} className={`w-4 h-4 ${fill}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              );
            })}
          </div>
          <span className="text-xs text-gray-500">{provider.rating} / 5</span>
        </div>
      </div>

      {/* Availability */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <svg className="w-4 h-4 text-[#0EA5E9] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span>{provider.availability}</span>
      </div>

      {/* AI reasoning */}
      <div className="bg-sky-50 border border-sky-100 rounded-xl px-4 py-3 text-sm text-gray-700">
        <p className="text-[10px] font-semibold text-[#0EA5E9] uppercase tracking-wider mb-1">AI Match Reason</p>
        <p className="italic leading-relaxed">{provider.reason}</p>
      </div>

      <button
        onClick={() => onBook(provider)}
        className="w-full bg-[#0EA5E9] text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-sky-600 active:scale-[0.98] transition-all"
      >
        Book This Provider
      </button>
    </div>
  );
}
