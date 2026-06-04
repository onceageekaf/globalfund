export function strategicValue(t) {
  return Math.round(t.clinical * 0.28 + t.manufac * 0.3 + t.span * 0.22 + t.leverage * 0.2);
}

export function composite(t) {
  return Math.round(
    t.clinical * 0.2 +
      t.manufac * 0.24 +
      t.readiness * 0.18 +
      t.span * 0.16 +
      t.cofin * 0.1 +
      t.leverage * 0.12
  );
}

export function status(t) {
  const sv = strategicValue(t);
  if (t.readiness >= 78) return 'ready';
  if (sv >= 66 && t.readiness < 78) return 'mid';
  return 'early';
}

export function enrichTechnology(t) {
  return {
    ...t,
    _sv: strategicValue(t),
    _comp: composite(t),
    _status: status(t),
    _span: t.diseases.length,
  };
}

export function barColor(v) {
  if (v >= 75) return '#14564E';
  if (v >= 55) return '#C8932A';
  return '#6B7280';
}

export const SORT_VAL = {
  name: (t) => t.name.toLowerCase(),
  status: (t) => ({ mid: 0, early: 1, ready: 2 })[t._status],
  diseases: (t) => t._span,
  manufac: (t) => t.manufac,
  readiness: (t) => t.readiness,
  composite: (t) => t._comp,
};
