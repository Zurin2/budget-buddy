'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getSupabase } from '@/utils/supabase/client';
import ChatBot from '@/components/chat/ChatBot';
import { GUIDE_BOT } from '@/components/chat/botConfigs';

// Public landing page — Apple tile grammar: black global nav, white hero tile,
// near-black product tile, parchment utility tile. Signed-in visitors skip it
// entirely and land on the Budget Tracker.

const ROWS = [
  ['GCash', '₱4,850.00'],
  ['Cash on Hand', '₱1,200.00'],
];

const FEATURES = [
  ['Two wallets, never mixed', 'GCash and Cash on Hand carry separate balances per category, the way real money works.'],
  ['A planner you can push down', 'Set a total per wallet, allocate it across categories, then send it straight into the tracker.'],
  ['Every move is undoable', 'The action log keeps the previous balance of each change, so one tap puts it back.'],
  ['Four assistants, one per page', 'Buddy, Planner, Scribble and Guide read the page you are on and only touch its data.'],
];

export default function Welcome() {
  const router = useRouter();
  const [checkingSession, setCheckingSession] = useState(true);

  const onAction = async (action) => {
    if (action.type !== 'navigate') return null;
    const map = {
      Home: { href: '/home', label: 'Budget Tracker' },
      BudgetPlanning: { href: '/budget-planning', label: 'Budget Planner' },
      Notes: { href: '/notes', label: 'Notes' },
    };
    const target = map[action.params?.page];
    if (!target) return 'I can only jump to the Budget Tracker, Budget Planner or Notes.';
    router.push(target.href);
    return `Opening ${target.label}.`;
  };

  // Logged-in users go straight to the tracker; the welcome page is for
  // visitors without a session (new users, or signed-out visitors).
  useEffect(() => {
    let alive = true;
    getSupabase()
      .auth.getSession()
      .then(({ data }) => {
        if (!alive) return;
        if (data?.session?.user) router.replace('/home');
        else setCheckingSession(false);
      })
      .catch(() => {
        if (alive) setCheckingSession(false);
      });
    return () => {
      alive = false;
    };
  }, [router]);

  if (checkingSession) {
    return (
      <div className="min-h-screen grid place-items-center bg-white">
        <div
          className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-blue-600 animate-spin"
          role="status"
          aria-label="Loading"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Global nav — true black, 44px, quiet */}
      <header className="h-11 bg-black text-white/80">
        <div className="max-w-[980px] mx-auto h-full px-4 flex items-center gap-6 text-[12px]">
          <Link href="/" className="flex items-center gap-2 text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" className="h-5 w-5" />
            <span className="font-medium">Budget Buddy</span>
          </Link>
          <nav className="hidden sm:flex items-center gap-6" aria-label="Sections">
            <a href="#track" className="hover:text-white transition-colors">Tracker</a>
            <a href="#plan" className="hover:text-white transition-colors">Planner</a>
            <a href="#how" className="hover:text-white transition-colors">How it works</a>
          </nav>
          <Link href="/login" className="ml-auto hover:text-white transition-colors">
            Sign in
          </Link>
        </div>
      </header>

      {/* Hero tile */}
      <section className="bg-white text-center px-4 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <div className="max-w-[980px] mx-auto">
          <h1 className="text-[34px] sm:text-[48px] md:text-[56px] leading-[1.07] font-semibold tracking-[-0.03em]">
            Know exactly where
            <br className="hidden sm:block" /> every peso went.
          </h1>
          <p className="mt-4 sm:mt-5 mx-auto max-w-[600px] text-[19px] sm:text-[21px] leading-snug text-slate-600">
            A budget tracker for the Philippines. Two wallets, one plan, and an assistant that
            does the bookkeeping when you would rather not.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/register"
              className="inline-flex items-center h-11 px-6 rounded-full bg-blue-600 text-white text-[15px] transition-colors hover:bg-blue-700 active:scale-[0.95]"
            >
              Create an account
            </Link>
            <Link
              href="/guide"
              className="inline-flex items-center h-11 px-6 rounded-full text-blue-600 text-[15px] ring-1 ring-inset ring-blue-600/40 transition-colors hover:bg-blue-50 active:scale-[0.95]"
            >
              Read the guide
            </Link>
          </div>

          {/* Ledger preview — real interface, not a mock screenshot */}
          <div className="mt-12 sm:mt-16 mx-auto max-w-[560px] rounded-[18px] border border-slate-200 bg-white text-left">
            <div className="px-5 pt-4 pb-3 border-b border-slate-200 flex items-baseline justify-between">
              <p className="text-[13px] text-slate-500">Budget Tracker</p>
              <p className="text-[13px] text-slate-500">March</p>
            </div>
            <div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200">
              <div className="px-5 py-3.5">
                <p className="text-[12px] text-slate-500">GCash</p>
                <p className="text-[24px] font-semibold tracking-[-0.02em] tabular-nums">₱4,850.00</p>
              </div>
              <div className="px-5 py-3.5">
                <p className="text-[12px] text-slate-500">Cash on Hand</p>
                <p className="text-[24px] font-semibold tracking-[-0.02em] tabular-nums">₱1,200.00</p>
              </div>
            </div>
            <ul className="divide-y divide-slate-200">
              {ROWS.map(([label, value]) => (
                <li key={label} className="px-5 py-3 flex items-center justify-between text-[15px]">
                  <span className="text-slate-900">Groceries · {label}</span>
                  <span className="text-slate-500 tabular-nums">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Dark product tile */}
      <section id="track" className="bg-[#1d1d1f] text-white px-4 py-16 sm:py-20">
        <div className="max-w-[980px] mx-auto">
          <p className="text-[12px] text-white/50">Tracking</p>
          <h2 className="mt-2 text-[28px] sm:text-[40px] leading-[1.1] font-semibold tracking-[-0.02em]">
            Log money in seconds.
          </h2>
          <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed text-white/70">
            Add, subtract or transfer between your two wallets. Quick actions push a whole budget
            plan in at once, and the log keeps every move reversible.
          </p>
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {[
              ['Add & subtract', 'Category + wallet + amount. Balances clamp at zero on the screen.'],
              ['Transfer', 'Move money between wallets without changing the category total.'],
              ['Undo', 'Restores the previous balance from the action log, then clears the entry.'],
            ].map(([title, body]) => (
              <div key={title} className="py-4 grid sm:grid-cols-[220px_1fr] gap-1 sm:gap-6">
                <p className="text-[15px] font-semibold">{title}</p>
                <p className="text-[15px] text-white/60">{body}</p>
              </div>
            ))}
          </div>
          <Link href="/guide" className="mt-8 inline-flex text-[15px] text-[#2997ff] hover:underline">
            See the workflows ›
          </Link>
        </div>
      </section>

      {/* Parchment utility tile */}
      <section id="plan" className="bg-[#f5f5f7] px-4 py-16 sm:py-20">
        <div className="max-w-[980px] mx-auto">
          <h2 className="text-[28px] sm:text-[40px] leading-[1.1] font-semibold tracking-[-0.02em]">
            Plan first. Then move it.
          </h2>
          <div id="how" className="mt-8 grid gap-3 sm:grid-cols-2">
            {FEATURES.map(([title, body]) => (
              <div key={title} className="rounded-[18px] bg-white border border-slate-200 px-5 py-4">
                <p className="text-[15px] font-semibold">{title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#f5f5f7] border-t border-slate-200 px-4 py-10">
        <div className="max-w-[980px] mx-auto flex flex-col sm:flex-row gap-3 sm:items-center text-[12px] text-slate-500">
          <p>Budget Buddy — personal budget tracking, built for GCash and cash.</p>
          <nav className="sm:ml-auto flex gap-5" aria-label="Footer">
            <Link href="/guide" className="hover:text-slate-900 transition-colors">Guide</Link>
            <Link href="/login" className="hover:text-slate-900 transition-colors">Sign in</Link>
            <Link href="/register" className="hover:text-slate-900 transition-colors">Create account</Link>
          </nav>
        </div>
      </footer>

      <ChatBot {...GUIDE_BOT} buildContext={() => ({ current_page: 'Welcome' })} onAction={onAction} />
    </div>
  );
}
