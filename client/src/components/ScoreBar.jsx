import { barColor } from '../utils/scoring';

export default function ScoreBar({ value, accentColor }) {
  const color = accentColor || barColor(value);
  return (
    <div className="flex items-center justify-end gap-2">
      <div className="h-1.5 w-[54px] shrink-0 overflow-hidden rounded-full bg-line">
        <i className="block h-full rounded-full" style={{ width: `${value}%`, background: color }} />
      </div>
      <span className="min-w-[24px] text-right font-semibold">{value}</span>
    </div>
  );
}
