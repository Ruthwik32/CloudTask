/**
 * Toast notification component.
 *
 * Props:
 * - type: 'success' | 'error'
 * - message: string to display (renders nothing when empty)
 * - onClose: optional callback for the dismiss (×) button
 */
const Toast = ({ type = 'success', message, onClose }) => {
  if (!message) return null;

  return (
    <div
      className={`toast toast-${type}`}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <span aria-hidden="true">{type === 'success' ? '✓' : '!'}</span>
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          className="toast-close"
          onClick={onClose}
          aria-label="Dismiss notification"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Toast;
