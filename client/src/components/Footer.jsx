export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line py-5 pb-10 text-[11.5px] leading-relaxed text-ink-soft">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-start justify-between gap-6 px-7">
        <div className="max-w-[560px]">
          <b className="text-ink">Demonstration instrument.</b> Technology characteristics are drawn from
          public sources; composite scores are <em>illustrative outputs of the assessment framework</em>{' '}
          shown to demonstrate method, not validated procurement guidance. A live engagement would populate
          scores through structured expert review and manufacturer engagement.
        </div>
        <div className="text-right">
          Prepared by <b className="text-ink">Atom Factory</b> · distributed research-grade manufacturing
          <br />
          Framework: manufacturability-first readiness assessment for NGMS
          <br />
          <span className="font-mono text-[10.5px]">v0.1 · scoping demo</span>
        </div>
      </div>
    </footer>
  );
}
