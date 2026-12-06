import { useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { Button } from './button';

/**
 * @typedef {object} ModalDetailItem
 * @property {string} label - Field label
 * @property {import('react').ReactNode} value - Field value or element
 */

/**
 * Reusable Bulma modal for displaying detailed record info and an optional large image.
 *
 * @param {object} props
 * @param {boolean} props.isOpen - Controls modal visibility
 * @param {() => void} props.onClose - Close handler
 * @param {string} props.title - Modal header title
 * @param {string} [props.subtitle] - Optional tag or subtitle above/beside title
 * @param {string} [props.imageUrl] - Optional large hero/preview image URL
 * @param {string} [props.imageAlt=''] - Alt text for the image
 * @param {ModalDetailItem[]} [props.details=[]] - Key/value rows displayed inside the modal
 * @param {import('react').ReactNode} [props.children] - Optional extra body content
 * @param {string} [props.maxWidth='42rem'] - Max width of the modal card
 */
export function InfoModal({
  isOpen,
  onClose,
  title,
  subtitle,
  imageUrl,
  imageAlt = '',
  details = [],
  children,
  maxWidth = '42rem',
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal is-active" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-background" onClick={onClose} />

      <div
        className="modal-card mx-3"
        style={{ maxWidth, width: '100%' }}
      >
        <header className="modal-card-head has-background-light">
          <div style={{ flex: 1, minWidth: 0 }}>
            {subtitle && (
              <span className="tag is-info is-light has-text-link-dark has-text-weight-semibold mb-1">
                {subtitle}
              </span>
            )}
            <p className="modal-card-title has-text-link-dark has-text-weight-bold mb-0">
              {title}
            </p>
          </div>

          <button
            type="button"
            className="delete"
            aria-label="Close modal"
            onClick={onClose}
          />
        </header>

        <section className="modal-card-body has-background-white has-text-dark">
          {imageUrl ? (
            <figure
              className="mb-4"
              style={{
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid #bae6fd',
                maxHeight: '22rem',
              }}
            >
              <img
                src={imageUrl}
                alt={imageAlt || title}
                style={{
                  width: '100%',
                  height: '20rem',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </figure>
          ) : (
            <div className="notification is-info is-light py-3 px-4 mb-4 is-size-7 has-text-link-dark">
              No photo available about this information.
            </div>
          )}

          {details.length > 0 && (
            <div className="box has-background-info-light p-4 mb-0">
              {details.map((item, idx) => (
                <div
                  key={`${item.label}-${idx}`}
                  className="is-flex is-justify-content-space-between is-align-items-center py-2"
                  style={{
                    gap: '1rem',
                    borderBottom:
                      idx < details.length - 1 ? '1px solid #bae6fd' : 'none',
                  }}
                >
                  <span className="has-text-weight-semibold has-text-link-dark is-size-7">
                    {item.label}
                  </span>
                  <span className="has-text-dark has-text-right is-size-7">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {children && <div className="mt-4">{children}</div>}
        </section>

        <footer className="modal-card-foot has-background-light is-justify-content-flex-end">
          <Button
            variant="secondary"
            size="is-small"
            icon={XMarkIcon}
            onClick={onClose}
          >
            Close
          </Button>
        </footer>
      </div>
    </div>
  );
}

export default InfoModal;
