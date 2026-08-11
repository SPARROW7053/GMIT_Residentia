import { createContext, useContext, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { clsx } from 'clsx';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

const ToastContext = createContext(null);

const iconMap = {
  success: <CheckCircle className="h-5 w-5 text-success-600 shrink-0" />,
  error:   <AlertCircle className="h-5 w-5 text-danger-600 shrink-0" />,
  warning: <AlertTriangle className="h-5 w-5 text-warning-600 shrink-0" />,
  info:    <Info className="h-5 w-5 text-info-600 shrink-0" />,
};

const bgMap = {
  success: 'bg-success-50 border-success-200',
  error:   'bg-danger-50 border-danger-200',
  warning: 'bg-warning-50 border-warning-200',
  info:    'bg-info-50 border-info-200',
};

let idCounter = 0;

function ToastItem({ toast, onRemove }) {
  return (
    <div
      className={clsx(
        'flex items-start gap-3 px-4 py-3 rounded-xl border shadow-md animate-slide-up min-w-[280px] max-w-sm',
        bgMap[toast.type] ?? 'bg-white border-neutral-200'
      )}
      role="alert"
    >
      {iconMap[toast.type]}
      <div className="flex-1 min-w-0">
        {toast.title && <p className="text-sm font-semibold text-neutral-900">{toast.title}</p>}
        <p className="text-sm text-neutral-700">{toast.message}</p>
      </div>
      <button
        onClick={() => onRemove(toast.id)}
        className="p-0.5 rounded hover:bg-black/10 text-neutral-500 shrink-0"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ type = 'info', title, message, duration = 4000 }) => {
    const id = ++idCounter;
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), duration);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      {createPortal(
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
          {toasts.map((t) => (
            <ToastItem key={t.id} toast={t} onRemove={removeToast} />
          ))}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
