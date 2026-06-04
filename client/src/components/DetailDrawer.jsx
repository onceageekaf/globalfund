import { useEffect } from 'react';
import { DIMS, DISEASE_LABEL, STATUS_META } from '../data/constants';
import { barColor } from '../utils/scoring';
import VendorText from './VendorText';

export default function DetailDrawer({ technology, onClose }) {
  const open = Boolean(technology);

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!technology) return null;

  const sm = STATUS_META[technology._status];
  const diseaseList = [
    ...technology.diseases.map((d) => DISEASE_LABEL[d]),
    ...(technology.extra ? [`+ ${technology.extra}`] : []),
  ];

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-ink/28 transition-opacity duration-200 ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside
        className={`fixed right-0 top-0 z-50 h-full w-[480px] max-w-[92vw] overflow-y-auto bg-paper shadow-drawer transition-transform duration-[260ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
          open ? 'translate-x-0' : 'translate-x-[102%]'
        }`}
      >
        <div className="sticky top-0 z-[2] border-b border-line bg-gradient-to-b from-surface to-paper px-7 pb-4 pt-6">
          <button
            type="button"
            className="absolute right-5 top-5 border-none bg-transparent text-[22px] leading-none text-ink-soft hover:text-ink"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
          <div className="text-[10.5px] font-semibold tracking-wide" style={{ color: sm.raw }}>
            ● {sm.label.toUpperCase()}
          </div>
          <h3 className="mb-1 mt-2 max-w-[380px] font-serif text-2xl font-semibold leading-tight tracking-tight">
            {technology.name}
          </h3>
          <VendorText vendor={technology.vendor} className="font-mono text-[12.5px] text-ink-soft" />
        </div>

        <div className="px-7 pb-16 pt-5">
          <div className="mb-5 flex items-baseline gap-2.5">
            <div className="font-serif text-[46px] font-semibold leading-none" style={{ color: sm.raw }}>
              {technology._comp}
            </div>
            <div className="text-[11.5px] leading-snug text-ink-soft">
              Composite
              <br />
              market-shaping
              <br />
              readiness
            </div>
          </div>
          <p className="text-[13.5px] leading-relaxed">{technology.desc}</p>

          <div className="mb-2.5 mt-5 border-b border-line pb-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">
            Disease coverage
          </div>
          <div className="flex flex-wrap gap-1.5">
            {diseaseList.map((d) => (
              <span
                key={d}
                className="rounded-full border border-line-strong bg-surface px-2.5 py-1 text-[11.5px] text-ink"
              >
                {d}
              </span>
            ))}
          </div>

          <div className="mb-2.5 mt-5 border-b border-line pb-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">
            Score breakdown
          </div>
          {DIMS.map(([key, label]) => {
            const v = technology[key];
            return (
              <div
                key={key}
                className="mb-2 grid grid-cols-[148px_1fr_30px] items-center gap-2.5 text-xs"
              >
                <span className="text-ink-soft">{label}</span>
                <div className="h-[7px] overflow-hidden rounded-full bg-line">
                  <i
                    className="block h-full rounded-full"
                    style={{ width: `${v}%`, background: barColor(v) }}
                  />
                </div>
                <span className="text-right font-mono font-semibold">{v}</span>
              </div>
            );
          })}

          <div className="mb-2.5 mt-5 border-b border-line pb-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">
            Distributed manufacturability — the Atom Factory lens
          </div>
          <p className="text-[13.5px] leading-relaxed">{technology.manufacNote}</p>

          <div className="mb-2.5 mt-5 border-b border-line pb-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">
            Regulatory &amp; procurement path
          </div>
          <p className="text-[13.5px] leading-relaxed">{technology.pqNote}</p>

          <div className="mb-2.5 mt-5 border-b border-line pb-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">
            Co-financing candidates
          </div>
          <div className="flex flex-wrap gap-1.5">
            {technology.cofinList.map((c) => (
              <span
                key={c}
                className="rounded-full border border-line-strong bg-surface px-2.5 py-1 text-[11.5px] text-ink"
              >
                {c}
              </span>
            ))}
          </div>

          <div className="mb-2.5 mt-5 border-b border-line pb-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">
            Recommended market-shaping action
          </div>
          <div className="rounded-lg border border-[#E8C9B8] bg-terra-soft px-4 py-3.5 text-[13px] leading-relaxed">
            <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-terra">
              Proposed intervention
            </div>
            {technology.action}
          </div>
        </div>
      </aside>
    </>
  );
}
