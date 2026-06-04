import { useCallback, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import DetailDrawer from './components/DetailDrawer';
import Footer from './components/Footer';
import Header from './components/Header';
import KpiStrip from './components/KpiStrip';
import MatrixChart from './components/MatrixChart';
import TechnologyTable from './components/TechnologyTable';
import { useTechnologies } from './hooks/useTechnologies';

export default function App() {
  const technologies = useTechnologies();
  const [selectedId, setSelectedId] = useState(null);
  const [midOnly, setMidOnly] = useState(false);

  const selected = technologies.find((t) => t.id === selectedId) ?? null;

  const handleSelect = useCallback((id) => setSelectedId(id), []);
  const handleClose = useCallback(() => setSelectedId(null), []);

  return (
    <>
      <Header />
      <KpiStrip technologies={technologies} />

      <section className="mx-auto max-w-[1280px] px-7 pb-2 pt-8">
        <div className="mb-1 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <div className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-soft">
              The thesis, in one chart
            </div>
            <h2 className="font-serif text-[21px] font-semibold tracking-tight">
              Where the market-shaping opportunity lives
            </h2>
          </div>
          <p className="max-w-[520px] text-right text-[12.5px] text-ink-soft max-[880px]:text-left">
            The Global Fund procures <em>downstream</em> of WHO prequalification. High-value tools that
            aren&apos;t yet procurable fall into a structural gap. That gap — the shaded zone — is where
            deliberate market shaping changes adoption curves fastest.
          </p>
        </div>
        <MatrixChart technologies={technologies} midOnly={midOnly} onSelect={handleSelect} />
      </section>

      <section className="mx-auto max-w-[1280px] px-7 pb-2 pt-8">
        <div className="mb-1 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <div className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-soft">
              Portfolio
            </div>
            <h2 className="font-serif text-[21px] font-semibold tracking-tight">
              Scored technology register
            </h2>
          </div>
          <p className="max-w-[520px] text-right text-[12.5px] text-ink-soft max-[880px]:text-left">
            Composite readiness blends clinical performance, distributed manufacturability, regulatory
            pathway, portfolio span and co-financing depth. Sort any column; click a row to open the
            assessment.
          </p>
        </div>
        <TechnologyTable
          technologies={technologies}
          midOnly={midOnly}
          onMidOnlyChange={setMidOnly}
          onSelect={handleSelect}
        />
      </section>

      <Footer />
      <DetailDrawer technology={selected} onClose={handleClose} />
      <Analytics />
    </>
  );
}
