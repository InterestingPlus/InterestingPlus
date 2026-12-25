'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { company } from '@/utils/dataHelpers';
import { PWAInstallButton } from './PWAInstallButton';

const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Portal', href: '/portal' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isRouteActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFA] rounded-md"
        >
          <img
            src={company.logo}
            alt="INTERESTING Plus logo"
            className="h-8 w-8 rounded-lg object-cover"
          />
          <span className="font-display text-[17px] font-bold tracking-tight text-[#0D0E11]">
            INTERESTING <span className="brand-gradient-text font-extrabold">Plus</span>
          </span>
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-[14px] font-medium">
          {NAV_LINKS.map((item) => {
            const isActive = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C5CFA] ${
                  isActive
                    ? 'text-[#0D0E11] font-semibold after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-[#7C5CFA] after:to-[#F48F78]'
                    : 'text-[#4B505A] hover:text-[#0D0E11]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 crisp black pill CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0D0E11] px-5 py-2 text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#23262E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFA]"
          >
            Get Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#0D0E11] hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#7C5CFA]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="md:hidden border-t border-slate-100 bg-white px-4 py-4 shadow-sm"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FDF6F2] text-[#0D0E11] font-semibold'
                      : 'text-[#4B505A] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#0D0E11] px-5 py-3 text-sm font-semibold text-white hover:bg-[#23262E]"
              >
                Get Free Quote
              </Link>
              <PWAInstallButton tone="light" className="w-full py-2.5" />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
