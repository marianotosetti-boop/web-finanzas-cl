import React from 'react';

export interface BreakdownSegment {
  label: string;
  value: number;
  color: string;
}

interface BreakdownBarProps {
  title?: string;
  segments: BreakdownSegment[];
  formatValue: (val: number) => string;
}

export default function BreakdownBar({ title, segments, formatValue }: BreakdownBarProps) {
  const validSegments = segments.filter((s) => Number.isFinite(s.value) && s.value > 0);
  const total = validSegments.reduce((sum, s) => sum + s.value, 0);

  if (total <= 0) return null;

  return (
    <div className="space-y-3 pt-2">
      {title && (
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </p>
      )}
      <div className="h-3.5 w-full rounded-full overflow-hidden bg-slate-800 flex">
        {validSegments.map((seg, idx) => {
          const pct = (seg.value / total) * 100;
          return (
            <div
              key={idx}
              style={{ width: `${pct}%`, backgroundColor: seg.color }}
              className="h-full transition-all duration-300"
              title={`${seg.label}: ${pct.toFixed(1)}%`}
            />
          );
        })}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
        {validSegments.map((seg, idx) => {
          const pct = (seg.value / total) * 100;
          return (
            <div key={idx} className="flex items-center gap-1.5 text-slate-300">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: seg.color }}
              />
              <span>{seg.label}:</span>
              <strong className="text-white tabular-nums">{formatValue(seg.value)}</strong>
              <span className="text-slate-400">({pct.toFixed(1)}%)</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ComparisonBars({
  title,
  items,
  formatValue,
}: {
  title?: string;
  items: { label: string; value: number; color: string }[];
  formatValue: (val: number) => string;
}) {
  const max = Math.max(...items.map((i) => Math.max(0, i.value)), 1);

  return (
    <div className="space-y-3 pt-2">
      {title && (
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </p>
      )}
      <div className="space-y-2.5">
        {items.map((item, idx) => {
          const widthPct = Math.max(4, (Math.max(0, item.value) / max) * 100);
          return (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">{item.label}</span>
                <strong className="text-white tabular-nums">{formatValue(item.value)}</strong>
              </div>
              <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${widthPct}%`, backgroundColor: item.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
