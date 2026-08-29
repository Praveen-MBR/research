/** @jsxImportSource preact */
import { useEffect, useState } from 'preact/hooks';

export default function Lightbox() {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState('');
  const [image, setImage] = useState('');

  useEffect(() => {
    const onClick = (e: Event) => {
      const cell = (e.target as HTMLElement).closest('[data-lightbox]') as HTMLElement | null;
      if (!cell) return;

      setLabel(cell.getAttribute('data-label') || 'Image Placeholder');
      setImage(cell.getAttribute('data-image') || '');
      setOpen(true);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div class={`lightbox${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
      <div class="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <button class="lightbox-close" onClick={() => setOpen(false)} aria-label="Close">x</button>
        {image ? (
          <>
            <img class="lightbox-image" src={image} alt={label} />
            <div class="lightbox-caption">{label}</div>
          </>
        ) : (
          <div class="lightbox-label">
            {label} - Lightbox Viewer
            <span style={{ fontSize: '10px', opacity: 0.6, marginTop: '4px', display: 'block' }}>
              JS execution measured here for INP benchmarking
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
