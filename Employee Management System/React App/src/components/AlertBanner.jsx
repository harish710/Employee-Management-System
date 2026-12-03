export default function AlertBanner({ message, type, onClose }) {
  if (!message) return null;

  return (
    <div className={`alert ${type === 'error' ? 'alert-error' : 'alert-success'}`}>
      <span>{message}</span>
      <button type="button" className="alert-close" onClick={onClose}>
        &times;
      </button>
    </div>
  );
}