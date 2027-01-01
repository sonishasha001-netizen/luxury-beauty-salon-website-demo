/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CategoryId } from './data/salonData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { LooksGallerySection } from './components/LooksGallerySection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';

export type ThemeMode = 'day' | 'night';

const THEME_STORAGE_KEY = 'arti-salon-theme';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = sessionStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'night' ? 'night' : 'day';
    } catch {
      return 'day';
    }
  });

  // Initially null so ONLY the four main category cards show until a user clicks one
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'night') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      sessionStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'day' ? 'night' : 'day'));
  }, []);

  const handleBookService = useCallback((serviceName: string) => {
    setPreselectedService(serviceName);
    const bookingEl = document.getElementById('booking');
    bookingEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleClearPreselected = useCallback(() => {
    setPreselectedService('');
  }, []);

  // Warm already-mounted DOM images during idle time after load so rapid native scrollbar drags
  // never trigger competing duplicate fetches or mid-drag JPEG decode bursts.
  useEffect(() => {
    let cancelled = false;
    let idleHandle: number | null = null;
    let timerHandle: ReturnType<typeof globalThis.setTimeout> | null = null;

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const schedule = (fn: () => void) => {
      if (typeof win.requestIdleCallback === 'function') {
        idleHandle = win.requestIdleCallback(fn, { timeout: 600 });
      } else {
        timerHandle = globalThis.setTimeout(fn, 80);
      }
    };

    const startWarmup = () => {
      if (cancelled) return;
      const domImgs = Array.from(document.querySelectorAll('img'));
      let index = 0;

      const decodeNext = () => {
        if (cancelled || index >= domImgs.length) return;
        const img = domImgs[index++];
        if (img.complete && img.naturalWidth > 0 && typeof img.decode === 'function') {
          img.decode().catch(() => {}).finally(() => {
            if (!cancelled) schedule(decodeNext);
          });
        } else {
          schedule(decodeNext);
        }
      };

      schedule(decodeNext);
    };

    if (document.readyState === 'complete') {
      startWarmup();
    } else {
      window.addEventListener('load', startWarmup, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', startWarmup);
      if (idleHandle !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== null) {
        globalThis.clearTimeout(timerHandle);
      }
    };
  }, []);

  // Native scrolling preserved everywhere; smooth scroll strictly for explicit anchor clicks
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash.length < 2) return;
      const section = document.querySelector(hash);
      if (!section) return;
      e.preventDefault();
      section.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    };
    document.addEventListener('click', onAnchorClick);
    return () => document.removeEventListener('click', onAnchorClick);
  }, []);

  return (
    <div className="theme-surface min-h-screen w-full bg-[#F7E9E3] text-[#30201D] dark:bg-[#1B1210] dark:text-[#F7E9E3]">
      <Header theme={theme} onToggleTheme={handleToggleTheme} />

      <main className="overflow-x-clip">
        <HeroSection />
        <ServicesSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onBookService={handleBookService}
        />
        <AboutSection />
        <BeforeAfterSection />
        <LooksGallerySection />
        <BookingSection
          preselectedService={preselectedService}
          onClearPreselected={handleClearPreselected}
        />
      </main>

      <Footer />
    </div>
  );
}
