'use client';

import { useEffect } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Info } from 'lucide-react';

const TONES = {
  success: { cls: 'bg-white border-green-600/30 text-green-700', Icon: CheckCircle2 },
  error: { cls: 'bg-white border-red-600/30 text-red-600', Icon: XCircle },
  warning: { cls: 'bg-white border-amber-600/30 text-amber-700', Icon: AlertTriangle },
  info: { cls: 'bg-white border-blue-600/30 text-blue-600', Icon: Info },
};

// Auto-dismissing toast. Render fixed top-right; the parent clears `message`
// via onClose (called automatically after ~4s or on click).
export default function AlertMessage({ type = 'info', message, onClose }) {
  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;
  const { cls, Icon } = TONES[type] || TONES.info;

  return (
    <div className="fixed top-4 right-4 z-50" role="status">
      <button
        onClick={onClose}
        className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] text-left backdrop-blur-xl ${cls}`}
      >
        <Icon size={16} className="shrink-0" />
        <span>{message}</span>
      </button>
    </div>
  );
}
