import { useFinance } from '../context/FinanceContext';
import './Toast.css';

const TYPE_ICON = {
  success: 'M5 12l4 4L19 6',
  warning: 'M12 3 2 21h20L12 3Zm0 7v4m0 3v.1',
  error: 'M6 6l12 12M18 6 6 18',
  info: 'M12 11v6m0-10v.1M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
};

/* Normalise unknown types to 'info' */
function normaliseType(type) {
  return ['success', 'warning', 'error', 'info'].includes(type) ? type : 'info';
}

export default function Toast() {
  const { toasts, dismissToast } = useFinance();

  if (toasts.length === 0) return null;

  return (
    <div
      className="toast-container"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => {
        const type = normaliseType(toast.type);
        const isError = type === 'error';
        return (
          <div
            key={toast.id}
            role={isError ? 'alert' : 'status'}
            className={`toast toast--${type}`}
          >
            <span className="toast__icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={TYPE_ICON[type]} />
              </svg>
            </span>
            <span className="toast__message">{toast.message}</span>
            <button
              type="button"
              className="toast__close"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
            >
              &#x2715;
            </button>
          </div>
        );
      })}
    </div>
  );
}
