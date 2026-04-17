const ICONS = {
  calendar: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  document: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  search: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  users: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
};

export default function EmptyState({ icon = 'document', title, message, action, onAction }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-10 flex flex-col items-center text-center">
      <div className="w-16 h-16 text-gray-200 mb-4">
        {ICONS[icon]}
      </div>
      <p className="text-gray-500 font-medium text-base">{title}</p>
      {message && (
        <p className="text-gray-400 text-sm mt-1 max-w-xs">{message}</p>
      )}
      {action && (
        <button
          onClick={onAction}
          className="mt-5 bg-[#0EA5E9] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-sky-600 transition-colors"
        >
          {action}
        </button>
      )}
    </div>
  );
}
