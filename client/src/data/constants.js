export const DIMS = [
  ['clinical', 'Clinical / programmatic performance'],
  ['manufac', 'Distributed manufacturability'],
  ['readiness', 'Regulatory readiness / time-to-PQ'],
  ['span', 'Portfolio span (multi-disease)'],
  ['cofin', 'Co-financing depth'],
  ['leverage', 'Market-shaping leverage'],
];

export const DISEASE_LABEL = { hiv: 'HIV', tb: 'TB', malaria: 'Malaria' };

export const STATUS_META = {
  mid: { label: 'Missing middle', cls: 'st-mid', color: 'text-terra', raw: '#B85C38', bg: 'bg-terra-soft' },
  ready: { label: 'Procurement-ready', cls: 'st-ready', color: 'text-teal', raw: '#14564E', bg: 'bg-teal-soft' },
  early: { label: 'Early / research', cls: 'st-early', color: 'text-slate-diag', raw: '#6B7280', bg: 'bg-slate-soft' },
};

export const MATRIX = { l: 64, r: 40, t: 30, b: 58, w: 980, h: 540 };
