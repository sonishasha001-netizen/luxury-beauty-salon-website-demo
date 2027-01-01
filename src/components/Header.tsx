import { memo, useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/salonData';
import type { ThemeMode } from '../App';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'SERVICES', href: '#services' },
  { label: 'ABOUT', href: '#about' },
  { label: 'LOOKS', href: '#looks' },
  { label: 'BOOK NOW', href: '#booking' },
];

export const Header = memo(function Header({ theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const el = backdropRef.current;
        if (!el) return;
        const isScrolled = !entry.isIntersecting;
        el.classList.toggle('opacity-100', isScrolled);
        el.classList.toggle('opacity-0', !isScrolled);
      },
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const isNight = theme === 'night';

  return (
    <>
      {/* Zero-JS-overhead scroll sentinel positioned across the top 36px of document flow */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-9 w-px"
      />

      <header className="fixed inset-x-0 top-0 z-50 py-4 md:py-5">
        {/* Dedicated backdrop layer toggled via ref (zero React re-renders during scrolling) */}
        <div
          ref={backdropRef}
          aria-hidden="true"
          className="theme-surface pointer-events-none absolute inset-0 border-b border-[#B8A39A]/45 bg-[#F7E9E3] opacity-0 shadow-[0_6px_24px_rgba(48,32,29,0.08)] transition-opacity duration-200 ease-out dark:border-[#E9D4C3]/15 dark:bg-[#1B1210] dark:shadow-[0_6px_28px_rgba(0,0,0,0.45)]"
        />
        <div className="relative z-10 mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8 lg:px-12">
          {/* Clean single-line brand wordmark */}
          <a
            href="#home"
            className="font-serif-brand shrink-0 whitespace-nowrap text-2xl font-semibold tracking-[0.16em] text-[#30201D] transition-opacity hover:opacity-80 dark:text-[#F7E9E3] sm:text-[27px]"
            aria-label={`${CONTACT_INFO.brandName} ${CONTACT_INFO.brandSubtitle}`}
          >
            {CONTACT_INFO.brandName}
          </a>

          {/* Primary desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="editorial-underline shrink-0 whitespace-nowrap text-[12px] font-semibold tracking-[0.14em] text-[#30201D] transition-colors hover:text-[#C87986] dark:text-[#F7E9E3] dark:hover:text-[#D9919E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions: Day/Night toggle + primary CTA + mobile hamburger */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isNight ? 'Switch to Day Mode' : 'Switch to Night Mode'}
              title={isNight ? 'Switch to Day Mode' : 'Switch to Night Mode'}
              className="theme-surface inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#30201D]/18 bg-[#F7E9E3]/90 text-[#30201D] transition-colors duration-200 hover:bg-[#30201D] hover:text-[#F7E9E3] dark:border-[#E9D4C3]/30 dark:bg-[#2D1F1C] dark:text-[#E9D4C3] dark:hover:bg-[#D9919E] dark:hover:text-[#1B1210]"
            >
              {isNight ? <Sun className="h-[17px] w-[17px]" /> : <Moon className="h-[17px] w-[17px]" />}
            </button>

            <a
              href="#booking"
              className="btn-rose hidden !min-h-[42px] !px-6 !py-2.5 !text-[11px] md:inline-flex"
            >
              BOOK YOUR LOOK
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="theme-surface inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#30201D]/20 bg-[#EBC4C5] text-[#30201D] transition-colors hover:bg-[#30201D] hover:text-[#F7E9E3] dark:border-[#E9D4C3]/30 dark:bg-[#2D1F1C] dark:text-[#F7E9E3] dark:hover:bg-[#D9919E] dark:hover:text-[#1B1210] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation drawer (hidden from paint/layer tree when closed) */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#EBC4C5] px-7 pb-10 pt-28 transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] dark:bg-[#1E1412] lg:hidden ${
          menuOpen
            ? 'visible pointer-events-auto opacity-100 translate-y-0'
            : 'invisible pointer-events-none opacity-0 -translate-y-4'
        }`}
        aria-hidden={!menuOpen}
      >
        <div>
          <p className="font-serif-brand text-base italic text-[#5C4641] dark:text-[#E9D4C3]">
            {CONTACT_INFO.brandSubtitle}
          </p>
          <nav
            aria-label="Mobile navigation"
            className="mt-6 flex flex-col divide-y divide-[#30201D]/15 border-y border-[#30201D]/15 dark:divide-[#E9D4C3]/15 dark:border-[#E9D4C3]/15"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="font-display flex items-center justify-between py-4 text-3xl font-bold tracking-wide text-[#30201D] transition-colors hover:text-[#C87986] dark:text-[#F7E9E3] dark:hover:text-[#D9919E]"
              >
                <span>{link.label}</span>
                <span className="text-xl text-[#C87986] dark:text-[#D9919E]" aria-hidden="true">→</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-4">
          <a
            href="#booking"
            onClick={handleLinkClick}
            className="btn-primary-brand w-full"
          >
            BOOK YOUR LOOK →
          </a>
          <p className="text-center text-xs font-medium text-[#5C4641] dark:text-[#E9D4C3]/80">
            {CONTACT_INFO.instagramHandle}
          </p>
        </div>
      </div>
    </>
  );
});
