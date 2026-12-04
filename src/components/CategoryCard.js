'use client';

// One category with both wallet balances, plus an optional remove (×) button.
// Apple grammar: hairline card, 17px semibold name, wallet values as quiet
// label/value pairs in tabular numerals.
export default function CategoryCard({ name, gcash_balance = 0, cash_balance = 0, subtitle, onRemove, children }) {
  const total = Number(gcash_balance) + Number(cash_balance);
  return (
    <div className="rounded-xl bg-white border border-slate-200 px-4 py-3.5 flex items-center gap-4">
      <div className="min-w-0 flex-1">
        <p className="text-[17px] font-semibold leading-snug text-slate-900 break-words">{name}</p>
        {subtitle ? <p className="text-[13px] text-slate-500 mt-0.5">{subtitle}</p> : null}
        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5 text-[13px]">
          <span className="text-slate-500">
            GCash <span className="text-slate-900 tabular-nums">₱{Number(gcash_balance).toFixed(2)}</span>
          </span>
          <span className="text-slate-500">
            Cash <span className="text-green-600 tabular-nums">₱{Number(cash_balance).toFixed(2)}</span>
          </span>
        </div>
      </div>
      <div className="text-right shrink-0">
        <p className="text-[12px] text-slate-500">Total</p>
        <p className="text-[17px] font-semibold text-slate-900 tabular-nums">₱{total.toFixed(2)}</p>
      </div>
      {children}
      {onRemove ? (
        <button
          onClick={onRemove}
          title={`Remove ${name}`}
          aria-label={`Remove ${name}`}
          className="w-9 h-9 rounded-full text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors grid place-items-center text-lg font-normal shrink-0 active:scale-[0.95]"
        >
          ×
        </button>
      ) : null}
    </div>
  );
}
