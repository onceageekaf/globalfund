export default function Header() {
  return (
    <header className="border-b border-line bg-gradient-to-b from-surface to-paper">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-6 px-7 pb-5 pt-8">
        <div>
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-terra">
            NextGen Market Shaping · Pillar 1 → Pillar 2
          </div>
          <h1 className="mt-2 max-w-[640px] font-serif text-[33px] font-semibold leading-tight tracking-tight max-[880px]:text-[26px]">
            Market-Shaping Readiness Command Centre
          </h1>
          <p className="mt-2 max-w-[560px] text-sm text-ink-soft">
            A manufacturability-first lens on candidate health technologies — scoring not just whether a
            tool works, but whether it can be <em>made near the point of need</em> and reach
            quality-assured procurement at scale.
          </p>
        </div>
        <div className="text-right font-mono text-[11.5px] leading-relaxed text-ink-soft">
          Scope: <b className="font-semibold text-ink">Diagnostics &amp; screening</b>
          <br />
          Diseases: <b className="font-semibold text-ink">HIV · TB · Malaria</b>
          <br />
          Technologies assessed: <b className="font-semibold text-ink">12</b>
          <br />
          <span className="mt-1.5 inline-block rounded-full border border-line-strong bg-teal-soft px-2.5 py-0.5 text-[10.5px] tracking-wide text-teal">
            Demo · illustrative scoring
          </span>
        </div>
      </div>
    </header>
  );
}
