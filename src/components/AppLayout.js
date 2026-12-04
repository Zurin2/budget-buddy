'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

// App shell used inside each authenticated page.
// Desktop (md+): sticky collapsible rail. Mobile: frosted parchment bar with a
// burger that opens a slide-in drawer over a dimmed backdrop.
export default function AppLayout({ user, onLogout, children }) {
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === 'undefined') return false;
    const stored = localStorage.getItem('sidebarCollapsed');
    return stored ? stored === 'true' : window.innerWidth < 768;
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggle = () => {
    setCollapsed((prev) => {
      localStorage.setItem('sidebarCollapsed', String(!prev));
      return !prev;
    });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      {/* Desktop sidebar */}
      <div className="md:flex min-h-screen">
        <div className="hidden md:block">
          <Sidebar user={user} onLogout={onLogout} collapsed={collapsed} onToggle={toggle} />
        </div>
        <main className="flex-1 min-w-0 pt-14 md:pt-0">{children}</main>
      </div>

      {/* Mobile top bar — frosted parchment, 56px */}
      <header className="md:hidden fixed top-0 inset-x-0 z-30 h-14 bg-[#f5f5f7]/80 backdrop-blur-xl saturate-180 border-b border-slate-200 flex items-center gap-2 px-3">
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="p-2.5 -ml-1 rounded-md text-slate-900 hover:bg-black/[0.04] transition-colors active:scale-[0.95]"
        >
          <Menu size={20} />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" className="h-6 w-6" />
        <span className="text-[15px] font-semibold tracking-tight">Budget Buddy</span>
        <Link href="/home" className="ml-auto text-[13px] text-blue-600 px-2 py-1.5">
          Tracker
        </Link>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Menu">
          <div
            className="absolute inset-0 bg-black/30 animate-fade-in"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-y-0 left-0 animate-drawer-in shadow-md">
            <Sidebar
              user={user}
              onLogout={onLogout}
              collapsed={false}
              mobile
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
