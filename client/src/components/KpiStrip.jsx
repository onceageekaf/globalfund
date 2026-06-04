export default function KpiStrip({ technologies }) {
  const total = technologies.length;
  const mid = technologies.filter((t) => t._status === 'mid').length;
  const ready = technologies.filter((t) => t._status === 'ready').length;
  const span = technologies.filter((t) => t._span >= 2).length;

  const items = [
    { value: total, label: 'Candidate technologies assessed', accent: false },
    {
      value: mid,
      label: 'In the “missing middle” — high value, not yet procurable',
      accent: true,
    },
    { value: ready, label: 'Procurement-ready (PQ pathway clear)', accent: false },
    { value: span, label: 'Span ≥2 of the three GF diseases', accent: false },
  ];

  return (
    <div className="border-b border-line bg-surface">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-4 px-7 max-[880px]:grid-cols-2">
        {items.map((item, i) => (
          <div
            key={item.label}
            className={`min-w-0 border-line px-6 py-[18px] ${
              i < items.length - 1 ? 'border-r' : ''
            } max-[880px]:border-r max-[880px]:even:border-r-0 max-[880px]:last:border-r-0`}
          >
            <div
              className={`font-serif text-[30px] font-semibold leading-none tabular-nums ${
                item.accent ? 'text-terra' : ''
              }`}
            >
              {item.value}
            </div>
            <div className="mt-1.5 text-[11.5px] leading-snug tracking-wide text-ink-soft">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
