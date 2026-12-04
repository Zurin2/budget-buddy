'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Wallet, StickyNote, Target, BookOpen, LogOut, ChevronsLeft, ChevronsRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Budget Tracker', path: '/home', icon: Wallet },
  { label: 'Budget Planner', path: '/budget-planning', icon: Target },
  { label: 'Notes', path: '/notes', icon: StickyNote },
  { label: 'Guide', path: '/guide', icon: BookOpen },
];

// The nav column. Desktop: sticky collapsible rail. Mobile: rendered expanded
// inside AppLayout's burger drawer (mobile=true, onNavigate closes the drawer).
// Apple grammar: parchment rail, hairline divider, quiet links, Action Blue for
// the current page — no gradient, no shadow.
export default function Sidebar({ user, onLogout, collapsed, onToggle, mobile = false, onNavigate }) {
  const pathname = usePathname();
  const isCollapsed = mobile ? false : collapsed;

  return (
    <aside
      className={`sticky top-0 h-screen bg-[#f5f5f7] text-slate-900 border-r border-slate-200 transition-[width] duration-200 flex flex-col ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand */}
      <div className={`flex items-center gap-2.5 px-5 h-14 ${isCollapsed ? 'justify-center px-0' : ''}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" className="h-7 w-7 shrink-0" />
        {!isCollapsed && <span className="text-[15px] font-semibold tracking-tight">Budget Buddy</span>}
      </div>

      <div className="mx-5 h-px bg-slate-200" aria-hidden="true" />

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5" aria-label="Main">
        {NAV_ITEMS.map(({ label, path, icon: Icon }) => {
          const active = pathname === path || pathname.startsWith(path + '/');
          return (
            <Link
              key={path}
              href={path}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              title={isCollapsed ? label : undefined}
              className={`flex items-center gap-2.5 h-11 rounded-md px-3 text-[15px] transition-colors active:scale-[0.98] ${
                active
                  ? 'bg-white text-blue-600 font-semibold ring-1 ring-inset ring-black/[0.04]'
                  : 'text-slate-600 hover:bg-black/[0.04] hover:text-slate-900'
              } ${isCollapsed ? 'justify-center px-0' : ''}`}
            >
              <Icon size={18} className="shrink-0" strokeWidth={active ? 2 : 1.7} />
              {!isCollapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle (desktop only) */}
      {!mobile && (
        <div className="px-2 pb-2">
          <button
            onClick={onToggle}
            className="flex items-center gap-2 h-9 w-full rounded-md px-3 text-[13px] text-slate-500 transition-colors hover:bg-black/[0.04] hover:text-slate-900"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <ChevronsRight size={16} className="mx-auto" />
            ) : (
              <>
                <ChevronsLeft size={16} />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Account footer */}
      <div className="border-t border-slate-200 p-3">
        {isCollapsed ? (
          <div className="relative group flex justify-center">
            <button
              className="w-9 h-9 rounded-full bg-slate-200 text-slate-700 grid place-items-center text-[13px] font-semibold"
              title={user?.email}
              aria-label={`Signed in as ${user?.email || 'unknown'}`}
            >
              {(user?.email || '?').charAt(0).toUpperCase()}
            </button>
            <div className="absolute bottom-11 left-2 hidden group-hover:block z-10 w-56 rounded-lg bg-white ring-1 ring-black/[0.06] shadow-md p-3 text-[13px]">
              <p className="truncate text-slate-600 mb-2">{user?.email}</p>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 w-full rounded-md px-2 py-1.5 text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut size={14} /> Log out
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 grid place-items-center text-[13px] font-semibold shrink-0">
              {(user?.email || '?').charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] text-slate-500 leading-tight">Signed in as</p>
              <p className="text-[13px] font-medium truncate leading-snug">{user?.email}</p>
            </div>
            <button
              onClick={onLogout}
              title="Log out"
              aria-label="Log out"
              className="p-2 rounded-md text-slate-500 hover:bg-black/[0.04] hover:text-slate-900 transition-colors"
            >
              <LogOut size={16} />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
