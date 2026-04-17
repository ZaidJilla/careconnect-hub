import { useState, useCallback } from 'react';

export function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  return { toast, showToast };
}

const TYPE_STYLES = {
  success: 'bg-green-500',
  error: 'bg-red-500',
  pending: 'bg-yellow-500',
};

export function Toast({ toast }) {
  if (!toast) return null;
  const bg = TYPE_STYLES[toast.type] ?? 'bg-green-500';
  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 toast-enter ${bg} text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-lg max-w-[90vw] text-center`}
    >
      {toast.message}
    </div>
  );
}
