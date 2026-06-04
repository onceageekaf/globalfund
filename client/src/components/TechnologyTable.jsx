import { useMemo, useState } from 'react';
import { DISEASE_LABEL, STATUS_META } from '../data/constants';
import { SORT_VAL } from '../utils/scoring';
import ScoreBar from './ScoreBar';
import VendorText from './VendorText';

const DISEASES = ['hiv', 'tb', 'malaria'];

const statusTagClass = {
  mid: 'bg-terra-soft text-terra',
  ready: 'bg-teal-soft text-teal',
  early: 'bg-slate-soft text-slate-diag',
};

const COLUMNS = [
  { key: 'name', label: 'Technology', align: 'left' },
  { key: 'status', label: 'Status', align: 'left' },
  { key: 'diseases', label: 'Span', align: 'right' },
  { key: 'manufac', label: 'Manufacturability', align: 'right' },
  { key: 'readiness', label: 'PQ readiness', align: 'right' },
  { key: 'composite', label: 'Readiness', align: 'right' },
];

function filterRows(technologies, { midOnly, activeDiseases, searchTerm }) {
  return technologies.filter((t) => {
    if (midOnly && t._status !== 'mid') return false;
    if (activeDiseases.size) {
      const hit = [...activeDiseases].some((d) => t.diseases.includes(d));
      if (!hit) return false;
    }
    if (searchTerm) {
      const hay = `${t.name} ${t.vendor} ${t.extra}`.toLowerCase();
      if (!hay.includes(searchTerm)) return false;
    }
    return true;
  });
}

export default function TechnologyTable({ technologies, midOnly, onMidOnlyChange, onSelect }) {
  const [sortKey, setSortKey] = useState('composite');
  const [sortDir, setSortDir] = useState(-1);
  const [activeDiseases, setActiveDiseases] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');

  const rows = useMemo(() => {
    const filtered = filterRows(technologies, {
      midOnly,
      activeDiseases,
      searchTerm: searchTerm.trim().toLowerCase(),
    });
    return [...filtered].sort((a, b) => {
      const va = SORT_VAL[sortKey](a);
      const vb = SORT_VAL[sortKey](b);
      if (va < vb) return -1 * sortDir;
      if (va > vb) return 1 * sortDir;
      return 0;
    });
  }, [technologies, midOnly, activeDiseases, searchTerm, sortKey, sortDir]);

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir((d) => d * -1);
    } else {
      setSortKey(key);
      setSortDir(key === 'name' ? 1 : -1);
    }
  }

  function toggleDisease(d) {
    setActiveDiseases((prev) => {
      const next = new Set(prev);
      if (next.has(d)) next.delete(d);
      else next.add(d);
      return next;
    });
  }

  return (
    <>
      <div className="mb-3.5 mt-5 flex flex-wrap items-center gap-2.5">
        <input
          type="search"
          placeholder="Search technologies…"
          autoComplete="off"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-[230px] rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-ink focus:border-teal focus:outline-none"
        />
        {DISEASES.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => toggleDisease(d)}
            className={`cursor-pointer select-none rounded-full border px-3 py-1.5 text-xs transition-colors ${
              activeDiseases.has(d)
                ? 'border-ink bg-ink text-paper'
                : 'border-line-strong bg-surface text-ink-soft hover:border-ink-soft'
            }`}
          >
            {DISEASE_LABEL[d]}
          </button>
        ))}
        <div className="flex-1" />
        <label className="flex cursor-pointer select-none items-center gap-2 text-xs text-ink-soft">
          <input
            type="checkbox"
            checked={midOnly}
            onChange={(e) => onMidOnlyChange(e.target.checked)}
          />
          Highlight missing middle only
        </label>
      </div>

      <div className="overflow-hidden rounded-[10px] border border-line bg-surface shadow-card">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className={`cursor-pointer select-none whitespace-nowrap border-b border-line-strong px-3.5 py-3 text-[11px] font-semibold uppercase tracking-wide text-ink-soft hover:text-ink ${
                    col.align === 'right' ? 'text-right' : 'text-left'
                  }`}
                >
                  {col.label}{' '}
                  <span className="text-[9px] opacity-40">
                    {sortKey === col.key ? (sortDir === -1 ? '▼' : '▲') : ''}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((t) => {
              const sm = STATUS_META[t._status];
              return (
                <tr
                  key={t.id}
                  onClick={() => onSelect(t.id)}
                  className="cursor-pointer border-b border-line transition-colors last:border-b-0 hover:bg-teal-soft"
                >
                  <td className="px-3.5 py-3 align-middle">
                    <div className="text-[13.5px] font-semibold">{t.name}</div>
                    <div className="mt-px text-[11.5px] text-ink-soft">
                      <VendorText vendor={t.vendor} />
                    </div>
                  </td>
                  <td className="px-3.5 py-3 align-middle">
                    <span
                      className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-semibold tracking-wide ${statusTagClass[t._status]}`}
                    >
                      {sm.label}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 text-right align-middle">
                    <div className="flex justify-end gap-0.5">
                      {DISEASES.map((d) => (
                        <span
                          key={d}
                          title={DISEASE_LABEL[d]}
                          className={`h-[7px] w-[7px] rounded-full ${
                            t.diseases.includes(d) ? 'bg-teal' : 'bg-line-strong'
                          }`}
                        />
                      ))}
                    </div>
                  </td>
                  <td className="px-3.5 py-3 text-right align-middle font-mono">
                    <ScoreBar value={t.manufac} />
                  </td>
                  <td className="px-3.5 py-3 text-right align-middle font-mono">
                    <ScoreBar value={t.readiness} />
                  </td>
                  <td className="px-3.5 py-3 text-right align-middle font-mono">
                    <div className="flex items-center justify-end gap-2">
                      <div className="h-1.5 w-[54px] shrink-0 overflow-hidden rounded-full bg-line">
                        <i
                          className="block h-full rounded-full"
                          style={{ width: `${t._comp}%`, background: sm.raw }}
                        />
                      </div>
                      <span className="min-w-[24px] text-right font-semibold" style={{ color: sm.raw }}>
                        {t._comp}
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
