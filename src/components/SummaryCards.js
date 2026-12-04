'use client';

// Five headline figures: label in quiet small caps-free text, value in large
// semibold tabular numerals (Apple hierarchy, no icon clutter).
export default function SummaryCards({ stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
      {stats.map((stat) => (
        <div key={stat.label} className="min-w-0 rounded-xl bg-white border border-slate-200 px-4 py-3.5">
          <p className="text-[12px] text-slate-500">{stat.label}</p>
          <p className="mt-1 text-[22px] leading-tight font-semibold tracking-[-0.02em] text-slate-900 break-words tabular-nums">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
