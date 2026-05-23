'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const PUBLIC_LINKS = [
  { href: '/library', label: 'Thư viện' },
  { href: '/search-by-image', label: 'Tìm bằng ảnh' },
  { href: '/moodboard', label: 'Moodboard' },
  { href: '/specs', label: 'Bộ spec' },
];

export function AppNav() {
  const pathname = usePathname();
  const [moodboardCount, setMoodboardCount] = useState(0);

  useEffect(() => {
    function sync() {
      try {
        const stored = JSON.parse(localStorage.getItem('moodboard') ?? '[]');
        setMoodboardCount(Array.isArray(stored) ? stored.length : 0);
      } catch {
        setMoodboardCount(0);
      }
    }
    sync();
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-8 h-14">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-1.5 shrink-0">
          <span className="text-sm font-semibold tracking-tight text-stone-950">MrCurtain</span>
          <span className="hidden text-xs text-stone-400 sm:inline">· Material Library</span>
        </Link>

        {/* Public nav */}
        <nav className="flex items-center gap-0.5">
          {PUBLIC_LINKS.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
            const isMoodboard = link.href === '/moodboard';
            return (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  'relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors',
                  isActive
                    ? 'bg-stone-950 text-white'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-950',
                ].join(' ')}
              >
                {link.label}
                {isMoodboard && moodboardCount > 0 && (
                  <span
                    className={[
                      'flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-medium leading-none',
                      isActive ? 'bg-white text-stone-950' : 'bg-stone-950 text-white',
                    ].join(' ')}
                  >
                    {moodboardCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Internal link */}
        <div className="flex items-center gap-2">
          <Link
            href="/vault"
            className={[
              'flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors',
              pathname.startsWith('/vault')
                ? 'border-stone-400 bg-stone-100 text-stone-800'
                : 'border-stone-200 text-stone-400 hover:border-stone-400 hover:text-stone-700',
            ].join(' ')}
          >
            <VaultIcon />
            Vault
          </Link>
        </div>
      </div>
    </header>
  );
}

function VaultIcon() {
  return (
    <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
      <rect x="1" y="4" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4 4V3a2 2 0 1 1 4 0v1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="6" cy="7.5" r="1" fill="currentColor" />
    </svg>
  );
}
