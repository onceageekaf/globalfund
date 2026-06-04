import { useEffect } from 'react';

const CEPHLA_URL = 'https://www.cephla.com/';

export default function CephlaModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    function onKey(e) {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    }
    document.addEventListener('keydown', onKey, true);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-ink/40"
        onClick={onClose}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cephla-modal-title"
        className="relative flex h-[min(88vh,820px)] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-card"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line bg-gradient-to-b from-surface to-paper px-5 py-3.5">
          <div>
            <h2 id="cephla-modal-title" className="font-serif text-lg font-semibold tracking-tight text-ink">
              Cephla
            </h2>
            <p className="mt-0.5 text-xs text-ink-soft">
              Open and scalable automated microscopes — Squid+ and Octopi
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={CEPHLA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line-strong bg-paper px-3 py-1.5 text-xs font-medium text-teal transition-colors hover:border-teal hover:bg-teal-soft"
            >
              Open in new tab ↗
            </a>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-md border-none bg-transparent text-xl leading-none text-ink-soft hover:bg-line hover:text-ink"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>
        <div className="relative min-h-0 flex-1 bg-paper">
          <iframe
            title="Cephla website"
            src={CEPHLA_URL}
            className="h-full w-full border-0 bg-white"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          />
          <p className="pointer-events-none absolute bottom-3 left-1/2 max-w-md -translate-x-1/2 rounded-full border border-line bg-surface/95 px-3 py-1 text-center text-[10.5px] text-ink-soft shadow-sm">
            Preview may be limited by the site — use{' '}
            <span className="font-medium text-teal">Open in new tab</span> for the full experience
          </p>
        </div>
      </div>
    </div>
  );
}
