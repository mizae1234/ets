'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { currentUser } from '@/lib/mockData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/timesheet" className="flex items-center gap-3">
          <Image src="/gulf-logo.svg" alt="GULF" width={120} height={32} className="h-8 w-auto" priority />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/timesheet"
            className="rounded-lg px-3 py-2 text-sm font-medium text-[#1B365D] transition-colors hover:bg-[#1B365D]/5 hover:text-[#1B365D]"
          >
            Timesheet
          </Link>
          <Link
            href="/admin/dashboard"
            className="rounded-lg px-3 py-2 text-sm font-medium text-[#1B365D]/70 transition-colors hover:bg-[#1B365D]/5 hover:text-[#1B365D]"
          >
            Admin
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-[#1B365D] transition-colors hover:bg-slate-100 md:hidden"
          aria-label="Menu"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* User info - desktop */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="text-right">
            <div className="text-sm font-medium text-[#1B365D]">{currentUser.name}</div>
            <div className="text-xs text-slate-400">Employee</div>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#1B365D] to-[#264573] text-sm font-bold text-white shadow-md">
            {currentUser.name.charAt(0)}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3 mb-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#1B365D] to-[#264573] text-sm font-bold text-white">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <div className="text-sm font-medium text-[#1B365D]">{currentUser.name}</div>
              <div className="text-xs text-slate-400">Employee</div>
            </div>
          </div>
          <Link href="/timesheet" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#1B365D] hover:bg-slate-50">
            Timesheet
          </Link>
          <Link href="/admin/dashboard" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#1B365D]/70 hover:bg-slate-50">
            Admin
          </Link>
        </div>
      )}
    </header>
  );
}
