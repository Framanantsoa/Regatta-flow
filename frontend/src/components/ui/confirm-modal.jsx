import { useEffect } from 'react';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { Button } from './button';

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to continue?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  loading = false,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !loading) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, loading, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal is-active"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div
        className="modal-background"
        style={{ backgroundColor: 'rgba(15, 23, 42, 0.35)' }}
        onClick={() => {
          if (!loading) onClose();
        }}
      />

      <div
        className="modal-card has-background-white"
        style={{
          maxWidth: '28rem',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 20px 25px -5px rgba(15, 23, 42, 0.12)',
        }}
      >
        <header
          className="modal-card-head has-background-info-light"
          style={{ borderBottom: '1px solid #e2e8f0' }}
        >
          <div className="is-flex is-align-items-center" style={{ gap: '0.6rem' }}>
            <span className="icon has-text-danger">
              <ExclamationTriangleIcon />
            </span>
            <p
              id="confirm-modal-title"
              className="modal-card-title is-size-5 has-text-link-dark mb-0"
            >
              {title}
            </p>
          </div>
        </header>

        <section className="modal-card-body has-background-white">
          <p className="has-text-info-dark">{message}</p>
        </section>

        <footer
          className="modal-card-foot has-background-white is-justify-content-flex-end"
          style={{ gap: '0.5rem', borderTop: '1px solid #e2e8f0' }}
        >
          <Button
            type="button"
            variant="secondary"
            disabled={loading}
            onClick={onClose}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={variant}
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </footer>
      </div>
    </div>
  );
}

export default ConfirmModal;