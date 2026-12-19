import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';

const ImagePreview = ({ src, title, onClose }) => {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <dialog ref={dialogRef} className="image-preview" aria-labelledby={titleId}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          event.preventDefault();
          dialogRef.current.close();
        }
      }}
      onClose={event => {
        // Strict Mode can queue a cleanup-close before reopening the dialog.
        if (!event.currentTarget.open) onClose();
      }}
      onClick={event => { if (event.target === event.currentTarget) dialogRef.current.close(); }}>
      <div className="image-preview__header">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="image-preview__close" aria-label="Close image preview" onClick={() => dialogRef.current.close()}>×</button>
      </div>
      <img src={src} alt={`${title} full screenshot`} className="image-preview__image" />
      <p className="image-preview__hint">Press Esc or click outside to close</p>
    </dialog>, document.body
  );
};
export default ImagePreview;
