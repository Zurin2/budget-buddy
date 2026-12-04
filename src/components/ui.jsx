'use client';

// Minimal shadcn-style primitives. Apple grammar (DESIGN.md): flat white
// surfaces with a 1px hairline, pill blue actions, hairlines instead of
// shadows, and scale(0.95) press feedback.

export function Card({ className = '', children, ...props }) {
  return (
    <div className={`rounded-xl bg-white border border-slate-200 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ className = '', children, ...props }) {
  return (
    <div className={`px-5 pt-5 pb-2 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className = '', children, ...props }) {
  return (
    <h3 className={`text-[17px] font-semibold leading-tight text-slate-900 ${className}`} {...props}>
      {children}
    </h3>
  );
}

export function CardContent({ className = '', children, ...props }) {
  return (
    <div className={`px-5 pb-5 pt-2 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function Button({ variant = 'default', size = 'default', className = '', children, ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-normal transition-colors transition-transform duration-150 ease-out active:scale-[0.95] disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2';
  const sizes = { default: 'h-11 px-5 text-[15px]', sm: 'h-8 px-3.5 text-[13px]', icon: 'h-11 w-11' };
  const variants = {
    default: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-[#fafafc] text-slate-900 ring-1 ring-inset ring-black/[0.06] hover:bg-slate-100',
    outline: 'bg-white text-blue-600 ring-1 ring-inset ring-blue-600/40 hover:bg-blue-50',
    ghost: 'text-slate-600 hover:bg-black/[0.04] hover:text-slate-900',
    destructive: 'bg-red-600 text-white hover:bg-red-700',
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant] || variants.default} ${className}`} {...props}>
      {children}
    </button>
  );
}

const fieldBase =
  'w-full h-11 rounded-md bg-white border border-slate-300 px-3.5 text-[15px] text-slate-900 transition-colors placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500/30';

export function Input({ className = '', ...props }) {
  return <input className={`${fieldBase} ${className}`} {...props} />;
}

export function Textarea({ className = '', ...props }) {
  return <textarea className={`${fieldBase} h-auto py-2.5`} {...props} />;
}

export function Label({ className = '', children, ...props }) {
  return (
    <label className={`block text-[13px] font-normal text-slate-500 mb-1.5 ${className}`} {...props}>
      {children}
    </label>
  );
}

export function Select({ className = '', children, ...props }) {
  return (
    <select className={`${fieldBase} ${className}`} {...props}>
      {children}
    </select>
  );
}

// GCash / Cash on Hand choice — two pill options, one selected in Action Blue.
export function CashTypeRadio({ value, onChange, name = 'cashType' }) {
  const options = [
    { value: 'gcash', label: 'GCash' },
    { value: 'cash', label: 'Cash on Hand' },
  ];
  return (
    <div className="flex gap-2" role="radiogroup" aria-label="Wallet">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          role="radio"
          aria-checked={value === opt.value}
          onClick={() => onChange(opt.value)}
          className={`flex-1 h-11 rounded-full border text-[15px] transition-colors active:scale-[0.98] ${
            value === opt.value
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
          data-cash-type={opt.value}
          data-name={name}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
